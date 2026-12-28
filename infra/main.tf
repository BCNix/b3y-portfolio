# www.biely.dev points at the main domain, so Cloudflare receives www visits
# and the redirect below can answer them
resource "cloudflare_dns_record" "www" {
  zone_id = local.zone_id
  name    = "www.biely.dev"
  type    = "CNAME"
  content = "biely.dev"
  proxied = true
  ttl     = 1 # automatic
}

# Send www.biely.dev/anything to biely.dev/anything
resource "cloudflare_ruleset" "redirects" {
  zone_id = local.zone_id
  name    = "default"
  kind    = "zone"
  phase   = "http_request_dynamic_redirect"

  rules = [
    {
      ref         = "www_to_root"
      description = "Send www to the main address"
      expression  = "http.host eq \"www.biely.dev\""
      action      = "redirect"
      action_parameters = {
        from_value = {
          status_code           = 301
          preserve_query_string = true
          target_url = {
            expression = "concat(\"https://biely.dev\", http.request.uri.path)"
          }
        }
      }
    }
  ]
}

resource "cloudflare_zone_setting" "always_use_https" {
  zone_id    = local.zone_id
  setting_id = "always_use_https"
  value      = "on"
}

resource "cloudflare_zone_setting" "min_tls_version" {
  zone_id    = local.zone_id
  setting_id = "min_tls_version"
  value      = "1.2"
}

# HSTS: browsers remember for a year to use HTTPS only
resource "cloudflare_zone_setting" "hsts" {
  zone_id    = local.zone_id
  setting_id = "security_header"
  value = {
    strict_transport_security = {
      enabled            = true
      max_age            = 31536000
      include_subdomains = true
      preload            = false
      nosniff            = false # public/_headers already sends this one
    }
  }
}

# Signs DNS answers, so nobody can fake where biely.dev points
resource "cloudflare_zone_dnssec" "biely_dev" {
  zone_id = local.zone_id
  status  = "active"
}