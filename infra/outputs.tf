output "dns" {
  description = "What the web records at GoDaddy become. Nothing else there changes: never MX or TXT."
  value = {
    "A @"       = google_compute_global_address.web["v4"].address
    "AAAA @"    = google_compute_global_address.web["v6"].address
    "CNAME www" = var.domain
  }
}

output "bucket" {
  description = "Where publish.yml puts the files."
  value       = google_storage_bucket.site.name
}
