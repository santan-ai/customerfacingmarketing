locals {
  # Every page, by its address. The site's links have no trailing slash
  # (astro.config.ts, trailingSlash "never") and its files are
  # <page>/index.html, so each page needs a route.
  # test/hosting.test.mjs fails when this list and the site disagree.
  pages = [
    "/contact",
    "/contact/thanks",
    "/demo",
    "/pricing",
    "/product",
    "/quote",
    "/security",
  ]

  # Old addresses, answered 301. /demo and /quote are pages above, not here:
  # their addresses carry ?intent=, which a load balancer redirect cannot add.
  redirects = {
    "/buying" = "/pricing"
  }

  www    = "www.${var.domain}"
  origin = var.app_origin == null ? "" : " ${var.app_origin}"

  # docs/implementation-plan.md, Content security policy.
  csp = join("; ", [
    "default-src 'self'",
    "script-src 'self'${local.origin}",
    "connect-src 'self'${local.origin}",
    "form-action 'self'${local.origin}",
    "base-uri 'self'",
    "frame-ancestors 'none'",
  ])

  headers = [
    "Content-Security-Policy: ${local.csp}",
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: strict-origin-when-cross-origin",
    # One day [C], and this name only: raise it once the site has settled.
    "Strict-Transport-Security: max-age=86400",
  ]

  ip_versions = { v4 = "IPV4", v6 = "IPV6" }
}

data "google_project" "web" {
  project_id = var.project
}

# ------------------------------------------------------------- the files --
# PRIVATE. Only the load balancer reads it, so the organization's
# domain-restricted sharing, which refuses allUsers, stays on.
resource "google_storage_bucket" "site" {
  name                        = "${var.project}-site"
  location                    = "US-CENTRAL1"
  uniform_bucket_level_access = true
  public_access_prevention    = "enforced"

  # The site's own page for a missing address, with a 404. A load balancer's
  # custom error response cannot do it: Google allows that only with a public
  # bucket. NOT PROVED with a private one: tools/prove-site.sh says. If it
  # fails, a missing address shows Google's plain 404 instead.
  website {
    not_found_page = "404.html"
  }

  # A bad publish can be undone: a replaced or deleted file is kept 30 days.
  versioning {
    enabled = true
  }
  lifecycle_rule {
    condition {
      days_since_noncurrent_time = 30
    }
    action {
      type = "Delete"
    }
  }
}

# Google makes this account when the first backend bucket is made.
# objectViewer includes listing, without which a missing file is a 403.
resource "google_storage_bucket_iam_member" "load_balancer" {
  bucket = google_storage_bucket.site.name
  role   = "roles/storage.objectViewer"
  member = "serviceAccount:service-${data.google_project.web.number}@https-lb.iam.gserviceaccount.com"

  depends_on = [google_compute_backend_bucket.site]
}

# All that CI may do here: write the site's files, and read the bucket's
# settings, which gcloud storage rsync does when it writes to the top of one.
resource "google_storage_bucket_iam_member" "publisher" {
  bucket = google_storage_bucket.site.name
  role   = "roles/storage.objectUser"
  member = "serviceAccount:${var.publisher}"
}

resource "google_storage_bucket_iam_member" "publisher_bucket" {
  bucket = google_storage_bucket.site.name
  role   = "roles/storage.legacyBucketReader"
  member = "serviceAccount:${var.publisher}"
}

# --------------------------------------------------------- the CDN, headers --
# Google caches from a private bucket only with FORCE_CACHE_ALL, which sets
# one lifetime for the whole backend. So there are two, on the one bucket:
# pages for five minutes, and /_astro/, whose file names change with their
# contents, for a year. publish.yml gives the files the same lifetimes.
resource "google_compute_backend_bucket" "site" {
  name        = "santan-web"
  bucket_name = google_storage_bucket.site.name
  enable_cdn  = true

  cdn_policy {
    cache_mode  = "FORCE_CACHE_ALL"
    default_ttl = 300
    client_ttl  = 300
    # Never the old page after the five minutes: Google's default is a day.
    serve_while_stale = 0
  }

  custom_response_headers = local.headers
}

resource "google_compute_backend_bucket" "assets" {
  name        = "santan-web-assets"
  bucket_name = google_storage_bucket.site.name
  enable_cdn  = true

  cdn_policy {
    cache_mode  = "FORCE_CACHE_ALL"
    default_ttl = 31536000
    client_ttl  = 31536000
  }

  custom_response_headers = local.headers
}

# ----------------------------------------------------------- the addresses --
resource "google_compute_global_address" "web" {
  for_each   = local.ip_versions
  name       = "santan-web-${each.key}"
  ip_version = each.value

  # DNS at GoDaddy points here.
  lifecycle {
    prevent_destroy = true
  }
}

# -------------------------------------------------------------- the routes --
resource "google_compute_url_map" "https" {
  name = "santan-web-https"

  # www, and any other name, goes to the site's one address. No
  # https_redirect in this map: Google allows it only on the http one.
  default_url_redirect {
    host_redirect          = var.domain
    redirect_response_code = "MOVED_PERMANENTLY_DEFAULT"
    strip_query            = false
  }

  host_rule {
    hosts        = [var.domain]
    path_matcher = "site"
  }

  path_matcher {
    name            = "site"
    default_service = google_compute_backend_bucket.site.id

    path_rule {
      paths   = ["/_astro/*"]
      service = google_compute_backend_bucket.assets.id
    }

    path_rule {
      paths   = ["/"]
      service = google_compute_backend_bucket.site.id
      route_action {
        url_rewrite {
          path_prefix_rewrite = "/index.html"
        }
      }
    }

    dynamic "path_rule" {
      for_each = local.pages
      content {
        paths   = [path_rule.value]
        service = google_compute_backend_bucket.site.id
        route_action {
          url_rewrite {
            path_prefix_rewrite = "${path_rule.value}/index.html"
          }
        }
      }
    }

    dynamic "path_rule" {
      for_each = local.redirects
      content {
        paths = [path_rule.key, "${path_rule.key}/"]
        url_redirect {
          path_redirect          = path_rule.value
          redirect_response_code = "MOVED_PERMANENTLY_DEFAULT"
          strip_query            = false
        }
      }
    }

    # /pricing/ goes to /pricing.
    dynamic "path_rule" {
      for_each = local.pages
      content {
        paths = ["${path_rule.value}/"]
        url_redirect {
          path_redirect          = path_rule.value
          redirect_response_code = "MOVED_PERMANENTLY_DEFAULT"
          strip_query            = false
        }
      }
    }
  }
}

resource "google_compute_url_map" "http" {
  name = "santan-web-http"

  default_url_redirect {
    host_redirect          = var.domain
    https_redirect         = true
    redirect_response_code = "MOVED_PERMANENTLY_DEFAULT"
    strip_query            = false
  }
}

# ------------------------------------------------- the certificate, the door --
# Issued by Google once both names resolve to the addresses above. A change of
# names makes a new certificate before the old one goes.
resource "google_compute_managed_ssl_certificate" "web" {
  name = "santan-web-${substr(sha256(join(",", [var.domain, local.www])), 0, 8)}"

  managed {
    domains = [var.domain, local.www]
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "google_compute_ssl_policy" "web" {
  name            = "santan-web"
  profile         = "MODERN"
  min_tls_version = "TLS_1_2"
}

resource "google_compute_target_https_proxy" "web" {
  name             = "santan-web-https"
  url_map          = google_compute_url_map.https.id
  ssl_certificates = [google_compute_managed_ssl_certificate.web.id]
  ssl_policy       = google_compute_ssl_policy.web.id
}

resource "google_compute_target_http_proxy" "web" {
  name    = "santan-web-http"
  url_map = google_compute_url_map.http.id
}

resource "google_compute_global_forwarding_rule" "https" {
  for_each              = local.ip_versions
  name                  = "santan-web-https-${each.key}"
  load_balancing_scheme = "EXTERNAL_MANAGED"
  ip_address            = google_compute_global_address.web[each.key].id
  port_range            = "443"
  target                = google_compute_target_https_proxy.web.id
}

resource "google_compute_global_forwarding_rule" "http" {
  for_each              = local.ip_versions
  name                  = "santan-web-http-${each.key}"
  load_balancing_scheme = "EXTERNAL_MANAGED"
  ip_address            = google_compute_global_address.web[each.key].id
  port_range            = "80"
  target                = google_compute_target_http_proxy.web.id
}
