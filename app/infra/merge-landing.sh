#!/bin/bash
# rank.nandivex.com serves two static exports from one folder: the web app and, at "/", the
# marketing landing page from /website. This copies the website into the app's export.
# Usage: merge-landing.sh <app out dir> <website out dir>
set -euo pipefail

app_out=${1:?app out dir}
site_out=${2:?website out dir}

# The app wins wherever both have a file (/verify/, robots.txt, sitemap.xml, manifest, icons).
# Next.js chunk names are content hashes, so the two _next folders can share one directory.
(cd "$site_out" && find . -type f) | while IFS= read -r file; do
  if [[ ! -e "$app_out/$file" ]]; then
    mkdir -p "$app_out/$(dirname "$file")"
    cp "$site_out/$file" "$app_out/$file"
  fi
done

# The one exception: the landing page replaces the app's root, which only redirected to sign-in.
cp "$site_out/index.html" "$site_out/index.txt" "$app_out/"
