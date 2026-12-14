#!/usr/bin/env bash
set -e

VERSION="$1"
if [ -z "$VERSION" ]; then
  read -r -p "Sürüm numarası (örn. v1.0.2): " VERSION
fi

if [ -z "$VERSION" ]; then
  echo "Hata: Sürüm numarası boş olamaz."
  exit 1
fi

if [[ "$VERSION" != v* ]]; then
  VERSION="v$VERSION"
fi

TODAY=$(date +%Y-%m-%d)

if [ -f CHANGELOG.md ] && grep -q "^## Son Değişiklikler (Sürüm Bekliyor)" CHANGELOG.md; then
  # Bekleyen değişiklikler başlığını verilen sürüm numarasıyla değiştir
  sed "s/^## Son Değişiklikler (Sürüm Bekliyor)/## $VERSION - $TODAY/" CHANGELOG.md > CHANGELOG.md.new
  mv CHANGELOG.md.new CHANGELOG.md
else
  read -r -p "Bu sürümdeki değişiklik notu (boş bırakılırsa otomatik özet alınır): " NOTE
  if [ -z "$NOTE" ]; then
    LAST_TAG=$(git describe --tags --abbrev=0 2>/dev/null || true)
    if [ -n "$LAST_TAG" ]; then
      AUTO_NOTES=$(git log "${LAST_TAG}..HEAD" --pretty=format:"- %s" 2>/dev/null || true)
    else
      AUTO_NOTES=$(git log -n 5 --pretty=format:"- %s" 2>/dev/null || true)
    fi
    if [ -z "$AUTO_NOTES" ]; then
      AUTO_NOTES="- Kod güncellemeleri ve iyileştirmeler."
    fi
  else
    AUTO_NOTES="- $NOTE"
  fi

  TMP_FILE=$(mktemp)
  {
    echo "## $VERSION - $TODAY"
    echo "$AUTO_NOTES"
    echo ""
  } > "$TMP_FILE"

  if [ -f CHANGELOG.md ]; then
    awk -v tmp="$TMP_FILE" '
      /^## / && !done {
        while ((getline line < tmp) > 0) print line
        close(tmp)
        done=1
      }
      { print }
      END {
        if (!done) {
          print ""
          while ((getline line < tmp) > 0) print line
          close(tmp)
        }
      }
    ' CHANGELOG.md > CHANGELOG.md.new && mv CHANGELOG.md.new CHANGELOG.md
  else
    {
      echo "# Değişiklik Geçmişi (Changelog)"
      echo ""
      cat "$TMP_FILE"
    } > CHANGELOG.md
  fi
  rm -f "$TMP_FILE"
fi

git add .
if [ -n "$(git status --porcelain)" ]; then
  git commit -m "Release $VERSION"
fi

git push
git tag "$VERSION"
git push origin "$VERSION"

echo "$VERSION sürümü CHANGELOG.md notlarıyla birlikte GitHub'a gönderildi."
