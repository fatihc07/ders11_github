#!/usr/bin/env bash
set -e

VERSION="$1"
if [ -z "$VERSION" ]; then
  read -r -p "Sürüm numarası (örn. v1.0.0): " VERSION
fi

if [ -z "$VERSION" ]; then
  echo "Hata: Sürüm numarası boş olamaz."
  exit 1
fi

if [[ "$VERSION" != v* ]]; then
  VERSION="v$VERSION"
fi

if [ -n "$(git status --porcelain)" ]; then
  git add .
  git commit -m "Release $VERSION"
fi

git push
git tag "$VERSION"
git push origin "$VERSION"

echo "$VERSION sürümü GitHub'a gönderildi. Releases sekmesinde otomatik yayınlanacak."
