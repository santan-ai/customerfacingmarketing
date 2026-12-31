variable "project" {
  description = "The website's project, made by hand in fldr-santan-web (runbook 13 step 15)."
  type        = string
  default     = "prj-santan-web"
}

variable "domain" {
  description = "The site's address. www.<domain> redirects to it."
  type        = string
  default     = "santan.ai"
}

variable "publisher" {
  description = "The identity .github/workflows/publish.yml signs in as, made by infra/bootstrap in santan-ai/pima."
  type        = string
  default     = "deploy-web@prj-santan-cicd.iam.gserviceaccount.com"
}

variable "app_origin" {
  description = "The Santan application's origin, allowed by the content security policy. The same value as the repository variable PUBLIC_SANTAN_APP_ORIGIN: set both or neither (KAN-349). Null: no sign-up, no prices."
  type        = string
  default     = null

  validation {
    condition     = var.app_origin == null || can(regex("^https://[a-z0-9-]+(\\.[a-z0-9-]+)+$", var.app_origin))
    error_message = "app_origin must be https:// and a DNS name, with no path, port or trailing slash."
  }
}
