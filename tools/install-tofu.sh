#!/usr/bin/env bash
#
# Install the OpenTofu version pinned in infra/.opentofu-version, checked
# against OpenTofu's published SHA256SUMS before it is unpacked.
#
#   ./tools/install-tofu.sh            installs into ~/.local/bin
#   ./tools/install-tofu.sh DIR        installs into DIR
#
# Used by CI (.github/workflows/ci.yml) and by a person in Cloud Shell
# (runbook 13 step 15), so both run the identical binary. No setup action from a
# third party: ground rule 1, and the reason the browser cache in verify.yml is
# GitHub's own (document 58 section 3).
#
# WHAT THE CHECK PROVES, AND WHAT IT DOES NOT. The sums file comes from the
# same release as the zip, so a match proves the download is the file the
# release published, intact. It does not prove who published the release:
# that is OpenTofu's cosign signature, and checking it needs cosign, which is
# another tool to install. Recorded as hardening in document 58 [C].
set -euo pipefail

HERE="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(tr -d '[:space:]' < "$HERE/infra/.opentofu-version")"
DEST="${1:-$HOME/.local/bin}"

case "$(uname -s)-$(uname -m)" in
  Linux-x86_64)  PLATFORM=linux_amd64 ;;
  Linux-aarch64) PLATFORM=linux_arm64 ;;
  Darwin-arm64)  PLATFORM=darwin_arm64 ;;
  *) echo "STOPPED: no OpenTofu build is named here for $(uname -s)-$(uname -m)." >&2; exit 1 ;;
esac

# ~~A tofu already on PATH that reports this version is used as it is.~~
# Struck 27 October 2026 (code review of PR #1): a version string is whatever
# the binary prints, so that skipped the checksum for any tofu at all. Every
# run now downloads and checks the release, and installs the checked binary.
# It is one small download, and "verified" then means verified every time.

ZIP="tofu_${VERSION}_${PLATFORM}.zip"
BASE="https://github.com/opentofu/opentofu/releases/download/v${VERSION}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

curl -fsSL -o "$WORK/$ZIP" "$BASE/$ZIP"
curl -fsSL -o "$WORK/SHA256SUMS" "$BASE/tofu_${VERSION}_SHA256SUMS"

# Exactly one line must name this file, matched on the whole name column, so a
# similarly named file cannot stand in for it.
WANT="$(awk -v f="$ZIP" '$2 == f || $2 == "*"f { print $1 }' "$WORK/SHA256SUMS")"
[ "$(printf '%s\n' "$WANT" | grep -c .)" = "1" ] \
  || { echo "STOPPED: SHA256SUMS does not name $ZIP exactly once." >&2; exit 1; }
HAVE="$(sha256sum "$WORK/$ZIP" | cut -d' ' -f1)"
[ "$HAVE" = "$WANT" ] \
  || { echo "STOPPED: $ZIP does not match its published checksum. Nothing was installed." >&2; exit 1; }

mkdir -p "$DEST"
unzip -o -q "$WORK/$ZIP" tofu -d "$DEST"
chmod +x "$DEST/tofu"
echo "installed $("$DEST/tofu" version | head -1) at $DEST/tofu (sha256 $HAVE)"
case ":$PATH:" in *":$DEST:"*) ;; *) echo "add it to PATH: export PATH=\"$DEST:\$PATH\"" ;; esac
# A tofu earlier on PATH would be run instead of the checked one.
FIRST="$(command -v tofu || true)"
if [ -n "$FIRST" ] && [ "$FIRST" != "$DEST/tofu" ]; then
  echo "NOTE: 'tofu' on this PATH is $FIRST, not the checked $DEST/tofu. Put $DEST first on PATH."
fi
