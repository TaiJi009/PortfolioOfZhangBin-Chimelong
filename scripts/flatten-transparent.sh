#!/usr/bin/env bash
# 02_角色素材 资产维护：检测含透明背景的 PNG，原位替换为白底图。
# 仅改写真正有透明像素的文件（YAVG < 阈值）；不透明文件跳过，不做无谓重编码。
# 依赖：ffmpeg、sips
set -euo pipefail

TARGET="/Users/benson/Github/Portfolio/Portfolio-ZhangBin-Text/03-投递战役/长隆-AI美术师资产设计/IP资料/02_作品集对象_长隆IP/02_角色素材"
THRESHOLD=254.5

alpha_avg() { # $1=png → 输出 alpha 通道平均亮度（255=完全不透明）
  ffmpeg -i "$1" -vf "format=rgba,alphaextract,signalstats,metadata=print:file=-" -f null - 2>/dev/null \
    | grep -m1 -oE 'YAVG=[0-9.]+' | cut -d= -f2
}

flattened=0
skipped=0
while IFS= read -r -d '' f; do
  avg="$(alpha_avg "$f" || true)"
  [ -z "$avg" ] && { echo "跳过（无法读取 alpha）: $f"; skipped=$((skipped+1)); continue; }
  opaque="$(awk -v a="$avg" -v t="$THRESHOLD" 'BEGIN{print (a>=t) ? 1 : 0}')"
  if [ "$opaque" = "1" ]; then
    skipped=$((skipped+1))
    continue
  fi
  W=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}')
  H=$(sips -g pixelHeight "$f" | awk '/pixelHeight/{print $2}')
  tmp="$(mktemp -d)/flat.png"
  ffmpeg -y -v error \
    -f lavfi -i "color=c=white:s=${W}x${H}" \
    -i "$f" \
    -filter_complex "[1]format=rgba[b];[0][b]overlay=0:0" \
    -frames:v 1 "$tmp"
  mv "$tmp" "$f"
  # 复检
  newavg="$(alpha_avg "$f")"
  printf "✓ 白底化 %s（alpha %s → %s）\n" "${f#$TARGET/}" "$avg" "$newavg"
  flattened=$((flattened+1))
done < <(find "$TARGET" -type f -name "*.png" -not -name ".DS_Store" -print0)

echo ""
echo "完成：白底化 $flattened 张，跳过 $skipped 张（不透明/无法读取）"
