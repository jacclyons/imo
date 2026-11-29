#!/usr/bin/env bash
# Build imo for iOS and upload it to App Store Connect (it then appears in TestFlight).
# Usage: npm run release
set -euo pipefail
cd "$(dirname "$0")/.."

if [ -f .asc.env ]; then set -a; . ./.asc.env; set +a; fi
: "${ASC_KEY_ID:?Set ASC_KEY_ID in .asc.env (see .asc.env.example)}"
: "${ASC_ISSUER_ID:?Set ASC_ISSUER_ID in .asc.env (see .asc.env.example)}"
KEY_PATH="${ASC_KEY_PATH:-$HOME/.appstoreconnect/private_keys/AuthKey_${ASC_KEY_ID}.p8}"
[ -f "$KEY_PATH" ] || { echo "No API key at $KEY_PATH" >&2; exit 1; }

AUTH=(-allowProvisioningUpdates
      -authenticationKeyPath "$KEY_PATH"
      -authenticationKeyID "$ASC_KEY_ID"
      -authenticationKeyIssuerID "$ASC_ISSUER_ID")
OUT=ios/build
ARCHIVE="$OUT/imo.xcarchive"
rm -rf "$OUT"
mkdir -p "$OUT"

echo "==> Copying www/ into the iOS project"
npx cap sync ios

echo "==> Archiving"
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release \
  -destination 'generic/platform=iOS' -archivePath "$ARCHIVE" "${AUTH[@]}" \
  archive | tee "$OUT/archive.log" | grep -E '^(\*\*|error:|warning: .*signing)' || true
[ -d "$ARCHIVE" ] || { echo "Archive failed; see $OUT/archive.log" >&2; exit 1; }

echo "==> Uploading to App Store Connect"
xcodebuild -exportArchive -archivePath "$ARCHIVE" \
  -exportOptionsPlist ios/ExportOptions.plist -exportPath "$OUT/export" "${AUTH[@]}"

echo "==> Uploaded. Apple usually takes 5-30 minutes to process it before it shows in TestFlight."
