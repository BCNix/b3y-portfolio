terraform {
  required_version = "~> 1.17"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.30"
    }
  }
}

# Reads its token from the CLOUDFLARE_API_TOKEN environment variable
provider "cloudflare" {}

locals {
  zone_id = "dd6fa5937dbc03ad67249f3064f71c51"
}