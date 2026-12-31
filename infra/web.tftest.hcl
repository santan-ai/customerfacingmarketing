# Against a mock provider: no cloud, no identity.
mock_provider "google" {
  mock_data "google_project" {
    defaults = { number = "123456789012" }
  }
}

run "without_the_application" {
  command = plan

  assert {
    condition     = google_storage_bucket.site.public_access_prevention == "enforced"
    error_message = "The bucket must stay private."
  }
  assert {
    condition     = google_compute_backend_bucket.site.custom_response_headers != null && contains(google_compute_backend_bucket.site.custom_response_headers, "Content-Security-Policy: default-src 'self'; script-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'")
    error_message = "With no application origin the policy allows this site only."
  }
  assert {
    condition = alltrue([for b in [google_compute_backend_bucket.site, google_compute_backend_bucket.assets] :
    b.cdn_policy[0].cache_mode == "FORCE_CACHE_ALL" && b.custom_response_headers == google_compute_backend_bucket.site.custom_response_headers])
    error_message = "Both backends cache a private bucket and send the same headers."
  }
  assert {
    condition     = google_storage_bucket_iam_member.load_balancer.member == "serviceAccount:service-123456789012@https-lb.iam.gserviceaccount.com"
    error_message = "The load balancer's own account reads the bucket."
  }
}

run "with_the_application" {
  command = plan
  variables {
    app_origin = "https://app.example.invalid"
  }
  assert {
    condition     = contains(google_compute_backend_bucket.site.custom_response_headers, "Content-Security-Policy: default-src 'self'; script-src 'self' https://app.example.invalid; connect-src 'self' https://app.example.invalid; form-action 'self' https://app.example.invalid; base-uri 'self'; frame-ancestors 'none'")
    error_message = "The policy must allow the application's origin in script-src, connect-src and form-action."
  }
}

run "an_origin_with_a_path_is_refused" {
  command = plan
  variables {
    app_origin = "https://app.example.invalid/x"
  }
  expect_failures = [var.app_origin]
}
