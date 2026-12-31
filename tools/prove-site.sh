#!/usr/bin/env bash
# Is the site being served as it should be? Reads only.
#
#   ./tools/prove-site.sh                 https://santan.ai
#   ./tools/prove-site.sh DOMAIN [APP_ORIGIN]
set -uo pipefail
DOMAIN="${1:-santan.ai}"
APP="${2:-}"
BAD=0

# want WHAT EXPECTED ACTUAL
want() {
  if [ "$2" = "$3" ]; then echo "ok    $1"; else echo "WRONG $1: expected '$2', got '$3'"; BAD=1; fi
}
ask() { curl -sS -o /dev/null --max-time 15 -w "$1" "$2"; }

HERE="$(cd "$(dirname "$0")/.." && pwd)"
PAGES="$(sed -n '/^  pages = \[/,/^  \]/s/^ *"\([^"]*\)".*/\1/p' "$HERE/infra/main.tf")"
[ -n "$PAGES" ] || { echo "STOPPED: no pages read from infra/main.tf" >&2; exit 1; }

for p in / $PAGES /robots.txt /sitemap-index.xml /.well-known/security.txt; do
  want "$p" 200 "$(ask '%{http_code}' "https://$DOMAIN$p")"
done
want "/buying goes to /pricing" "301 https://$DOMAIN/pricing" "$(ask '%{http_code} %{redirect_url}' "https://$DOMAIN/buying")"
want "/pricing/ goes to /pricing" "301 https://$DOMAIN/pricing" "$(ask '%{http_code} %{redirect_url}' "https://$DOMAIN/pricing/")"
want "www goes to the apex" "301 https://$DOMAIN/pricing?a=b" "$(ask '%{http_code} %{redirect_url}' "https://www.$DOMAIN/pricing?a=b")"
want "http goes to https" "301 https://$DOMAIN/" "$(ask '%{http_code} %{redirect_url}' "http://$DOMAIN/")"

MISSING="$(curl -sS --max-time 15 -w '\n%{http_code}' "https://$DOMAIN/no-such-page")"
want "a missing page is a 404" 404 "${MISSING##*$'\n'}"
case "$MISSING" in *'id="main"'*) own=yes ;; *) own=no ;; esac
want "with the site's own 404 page" yes "$own"

HEAD="$(curl -sSI --max-time 15 "https://$DOMAIN/" | tr -d '\r')"
O="${APP:+ $APP}"
want "content security policy" \
  "default-src 'self'; script-src 'self'$O; connect-src 'self'$O; form-action 'self'$O; base-uri 'self'; frame-ancestors 'none'" \
  "$(printf '%s\n' "$HEAD" | sed -n 's/^content-security-policy: //Ip')"
want "nosniff" nosniff "$(printf '%s\n' "$HEAD" | sed -n 's/^x-content-type-options: //Ip')"
want "referrer policy" strict-origin-when-cross-origin "$(printf '%s\n' "$HEAD" | sed -n 's/^referrer-policy: //Ip')"
want "strict transport security" max-age=86400 "$(printf '%s\n' "$HEAD" | sed -n 's/^strict-transport-security: //Ip')"

HOME_PAGE="$(curl -sS --max-time 15 "https://$DOMAIN/")"
case "$HOME_PAGE" in *'id="main"'*) own=yes ;; *) own=no ;; esac
want "the home page is Santan's" yes "$own"
CSS="$(printf '%s' "$HOME_PAGE" | grep -oE '/_astro/[^"]+\.css' | head -1)"
want "its stylesheet ${CSS:-(none found)}" "200 text/css" "$(ask '%{http_code} %{content_type}' "https://$DOMAIN$CSS" | cut -d';' -f1)"
# Asked again, the CDN answers it from its cache, and says how old it is.
sleep 2
curl -sSI --max-time 15 "https://$DOMAIN$CSS" | grep -qi '^age:' && aged=yes || aged=no
want "the CDN caches it" yes "$aged"

[ "$BAD" = 0 ] && echo "== $DOMAIN is served correctly" || { echo "== $DOMAIN has problems, above"; exit 1; }
