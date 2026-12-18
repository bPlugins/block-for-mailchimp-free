#!/bin/sh
# Builds block-for-mailchimp.zip (with a block-for-mailchimp/ top folder) from the files .distignore keeps.
set -e
cd "$(dirname "$0")/.."
TMP=$(mktemp -d)
rsync -a --exclude-from=.distignore ./ "$TMP/block-for-mailchimp/"
rm -f block-for-mailchimp.zip
(cd "$TMP" && COPYFILE_DISABLE=1 zip -qrX - block-for-mailchimp -x '*.DS_Store') > block-for-mailchimp.zip
rm -rf "$TMP"
echo "Created block-for-mailchimp.zip"
