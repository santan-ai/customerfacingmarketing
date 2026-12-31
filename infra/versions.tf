# The website's hosting (KAN-183; document 58 section 14.4 in santan-ai/pima).
#
# APPLIED BY A PERSON, FROM CLOUD SHELL, NEVER FROM CI [C]. It changes rarely,
# and an identity able to apply it would need the shared state bucket, which
# also holds the platform's state. The one identity CI has, deploy-web, can
# write the site's files and nothing else. The steps are runbook 13 step 15 in
# santan-ai/pima. This repository is public: no secret, and nothing about
# people or accounts, belongs here.
terraform {
  required_version = "~> 1.13.0"

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 8.8.1"
    }
  }

  backend "gcs" {
    bucket = "santan-tofu-state"
    prefix = "santan-web"
  }
}

# Calls count against the website's own project, whatever project Cloud Shell
# happens to be set to.
provider "google" {
  project               = var.project
  region                = "us-central1"
  billing_project       = var.project
  user_project_override = true
}
