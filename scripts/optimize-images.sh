#!/usr/bin/env bash
# 源图 → WebP：
#   - 官方立绘：先压平透明背景为白底（对比滑块两侧底色一致），再转 WebP
#   - 宽幅设定板（w>h）：保持原尺寸，q85（保留板内小字信息）
#   - 其余（竖幅/方形立绘）：高度压到 ≤1400px，q85
# 输出到 frontend/public/assets/，文件名全部 ASCII 化。
# 依赖：sips（macOS 自带）、cwebp（brew install webp）、ffmpeg（白底压平）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IP="/Users/benson/Github/Portfolio/Portfolio-ZhangBin-Text/03-投递战役/长隆-AI美术师资产设计/IP资料/02_作品集对象_长隆IP"
SRC_AIGC="$IP/03_AIGC生成物/02_卡卡虎角色四视图"
SRC_OFFICIAL="$IP/01_源素材/02_卡卡虎大冒险_卡卡琦琦波比"
SRC_MEIZHU="$IP/02_角色素材/01_妹猪和朋友仔/10_群像合影"
OUT="$ROOT/frontend/public/assets"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# 透明背景 → 白底（无损合成，尺寸不变）
flatten_white() { # $1=源  $2=输出png
  local W H
  read -r W H <<< "$(sips -g pixelWidth -g pixelHeight "$1" \
    | awk '/pixelWidth/{w=$2}/pixelHeight/{h=$2}END{print w, h}')"
  ffmpeg -y -v error \
    -f lavfi -i "color=c=white:s=${W}x${H}" \
    -i "$1" \
    -filter_complex "[1]format=rgba[b];[0][b]overlay=0:0" \
    -frames:v 1 "$2"
}

convert() { # $1=源文件  $2=输出文件  [$3=flatten]
  local src="$1" out="$2" flatten="${3:-}"
  [ -f "$src" ] || { echo "✗ 缺源文件: $src"; exit 1; }
  mkdir -p "$(dirname "$out")"
  local W H use_src="$src"
  read -r W H <<< "$(sips -g pixelWidth -g pixelHeight "$src" \
    | awk '/pixelWidth/{w=$2}/pixelHeight/{h=$2}END{print w, h}')"
  if [ "$flatten" = "flatten" ]; then
    use_src="$TMP/flatten.png"
    flatten_white "$src" "$use_src"
  fi
  if [ "$W" -gt "$H" ]; then
    cwebp -quiet -q 85 "$use_src" -o "$out"
  else
    cwebp -quiet -q 85 -resize 0 1400 "$use_src" -o "$out"
  fi
  printf "✓ %-52s %sx%s → %s\n" "$(basename "$out")" "$W" "$H" "$(du -h "$out" | cut -f1)"
}

# id|AIGC夹|官方立绘源文件
MAP=(
  "kaka|01_卡卡_白虎|01_卡卡虎_官方立绘_长隆官网明星页.png"
  "qiqi|02_琦琦_金虎|06_琦琦_官方立绘_长隆官网明星页.png"
  "bobi|03_波比_胖虎|07_波比_官方立绘_长隆官网明星页.png"
  "xiaojingling|04_小精灵_鲸鲨宝宝|08_小精灵_官方立绘_长隆官网明星页.png"
  "jingshawang|05_鲸鲨王_鲸鲨|09_鲸鲨王_官方立绘_长隆官网明星页.png"
  "huazai|06_华仔_海豚|10_华仔_官方立绘_长隆官网明星页.png"
  "bailuwa|07_白露娃_白鲸|11_白露娃_官方立绘_长隆官网明星页.png"
  "sisi|08_思思_海狮|12_思思_官方立绘_长隆官网明星页.png"
  "tudou|09_土豆先生_企鹅|13_土豆先生_官方立绘_长隆官网明星页.png"
  "guiboshi|10_龟博士_海龟|14_龟博士_官方立绘_长隆官网明星页.png"
  "kala|11_卡拉_神仙鱼|15_卡拉_官方立绘_长隆官网明星页.png"
  "momo|12_嬷嬷_魔鬼鱼|16_嬷嬷_官方立绘_长隆官网明星页.png"
  "paopao|13_泡泡_刺鲀|17_泡泡_官方立绘_长隆官网明星页.png"
  "dachui|14_大锤_锤头鲨|18_大锤_官方立绘_长隆官网明星页.png"
)

echo "== 官方立绘 → official.webp（白底压平 + pad 到对应全身立绘宽高比，保证对比滑块两层几何一致）=="
for row in "${MAP[@]}"; do
  IFS='|' read -r id dir official <<< "$row"
  src="$SRC_OFFICIAL/$official"
  [ -f "$src" ] || { echo "✗ 缺源文件: $src"; exit 1; }
  # 以全身立绘画布为基准：①白底压平（透明图直接 pad/scale 会产生黑块）②等比放大到
  # 覆盖画布后中央裁切——两层比例一致且两侧角色大小协调（官方源 550px 放大后仅用于网页展示）
  # 文件名动态匹配（部分角色为 1_全身立绘_无护目镜.png 等变体名）
  FB="$(ls "$SRC_AIGC/$dir"/1_全身立绘*.png 2>/dev/null | head -1 || true)"
  read -r OW OH <<< "$(sips -g pixelWidth -g pixelHeight "$src" \
    | awk '/pixelWidth/{w=$2}/pixelHeight/{h=$2}END{print w, h}')"
  # ① 压平透明为白底
  ffmpeg -y -v error \
    -f lavfi -i "color=c=white:s=${OW}x${OH}" \
    -i "$src" \
    -filter_complex "[1]format=rgba[b];[0][b]overlay=0:0" \
    -frames:v 1 "$TMP/official_flat.png"
  use="$TMP/official_src.png"
  if [ -n "$FB" ] && [ -f "$FB" ]; then
    read -r FW FH <<< "$(sips -g pixelWidth -g pixelHeight "$FB" \
      | awk '/pixelWidth/{w=$2}/pixelHeight/{h=$2}END{print w, h}')"
    # ② 放大覆盖 + 中央裁切到全身立绘比例
    ffmpeg -y -v error -i "$TMP/official_flat.png" \
      -vf "scale=${FW}:${FH}:force_original_aspect_ratio=decrease,pad=${FW}:${FH}:(ow-iw)/2:(oh-ih)/2:color=white" \
      -frames:v 1 "$use"
    dims="${FW}x${FH}"
  else
    cp "$TMP/official_flat.png" "$use"
    dims="${OW}x${OH}"
    echo "  (未找到全身立绘，仅压平: $id)"
  fi
  cwebp -quiet -q 85 "$use" -o "$OUT/characters/$id/official.webp"
  printf "✓ %-40s %s → %s\n" "characters/$id/official.webp" "$dims" "$(du -h "$OUT/characters/$id/official.webp" | cut -f1)"
done

echo "== AIGC 再设计资产 → fullbody/board.webp =="
declare -a FILES=(
  "kaka|01_卡卡_白虎|1_全身立绘.png|fullbody"
  "kaka|01_卡卡_白虎|2_四视图设定板.png|board"
  "qiqi|02_琦琦_金虎|1_全身立绘.png|fullbody"
  "qiqi|02_琦琦_金虎|2_四视图设定板.png|board"
  "bobi|03_波比_胖虎|1_全身立绘.png|fullbody"
  "bobi|03_波比_胖虎|2_四视图设定板.png|board"
  "xiaojingling|04_小精灵_鲸鲨宝宝|1_全身立绘.png|fullbody"
  "xiaojingling|04_小精灵_鲸鲨宝宝|2_四视图设定板.png|board"
  "jingshawang|05_鲸鲨王_鲸鲨|1_全身立绘.png|fullbody"
  "jingshawang|05_鲸鲨王_鲸鲨|2_四视图设定板.png|board"
  "huazai|06_华仔_海豚|1_全身立绘.png|fullbody"
  "huazai|06_华仔_海豚|2_四视图设定板.png|board"
  "bailuwa|07_白露娃_白鲸|1_全身立绘.png|fullbody"
  "bailuwa|07_白露娃_白鲸|2_四视图设定板.png|board"
  "sisi|08_思思_海狮|1_全身立绘.png|fullbody"
  "sisi|08_思思_海狮|2_四视图设定板.png|board"
  "tudou|09_土豆先生_企鹅|1_全身立绘_无护目镜.png|fullbody"
  "tudou|09_土豆先生_企鹅|2_三视图设定板.png|board"
  "guiboshi|10_龟博士_海龟|1_全身立绘.png|fullbody"
  "guiboshi|10_龟博士_海龟|2_四视图设定板.png|board"
  "kala|11_卡拉_神仙鱼|1_全身立绘.png|fullbody"
  "kala|11_卡拉_神仙鱼|2_四视图设定板.png|board"
  "momo|12_嬷嬷_魔鬼鱼|1_全身立绘.png|fullbody"
  "momo|12_嬷嬷_魔鬼鱼|2_四视图设定板.png|board"
  "paopao|13_泡泡_刺鲀|1_全身立绘.png|fullbody"
  "paopao|13_泡泡_刺鲀|2_四视图设定板.png|board"
  "dachui|14_大锤_锤头鲨|1_全身立绘.png|fullbody"
  "dachui|14_大锤_锤头鲨|2_四视图设定板.png|board"
)
for row in "${FILES[@]}"; do
  IFS='|' read -r id dir file slot <<< "$row"
  convert "$SRC_AIGC/$dir/$file" "$OUT/characters/$id/$slot.webp"
done

echo "== 妹猪 → meizhu/ =="
convert "$SRC_MEIZHU/SC07_01首帧_13.12s_群像.png" "$OUT/meizhu/group.webp"
convert "$IP/03_AIGC生成物/01_妹猪角色四视图/01_妹猪_熊猫/3_艺术优化设计（codex）.png" "$OUT/meizhu/hero.webp"

echo "== 妹猪角色四视图资产 → meizhu4/ =="
SRC_M4="$IP/03_AIGC生成物/01_妹猪角色四视图"
ROSTER=(
  "meizhu|01_妹猪_熊猫"
  "xiaoyezi|02_小叶子_考拉"
  "weifeng|03_威风_大象"
  "coco|04_Coco_黑猩猩"
  "huahua|05_花花_树懒"
  "zhuangzhuang|06_壮壮_山魈"
  "sigua|07_丝瓜_小猴"
  "nazong|08_纳总_长鼻"
  "liqiu|09_立秋_犀牛"
)

echo "-- 四视图资产 → meizhu4/（总览页展陈用）--"
for row in "${ROSTER[@]}"; do
  IFS='|' read -r id dir <<< "$row"
  mkdir -p "$OUT/meizhu4"
  # 原片全身立绘（竖幅，高≤1400）
  M4_OFFICIAL="$SRC_M4/$dir/1_原片-全身图.png"
  if [ -f "$M4_OFFICIAL" ]; then
    cwebp -quiet -q 85 -resize 0 1400 "$M4_OFFICIAL" -o "$OUT/meizhu4/${id}_official.webp"
    printf "✓ meizhu4/%s_official.webp\n" "$id"
  else
    echo "  (缺 1_原片-全身图: $dir)"
  fi
  # 原片三视图（宽幅 → 宽 1600；滑块 before 层）；后缀"2"为用户替换的新版，显式优先
  M4_PRE="$SRC_M4/$dir/1_原片三视图2.png"
  [ -f "$M4_PRE" ] || M4_PRE="$SRC_M4/$dir/1_原片三视图.png"
  if [ -f "$M4_PRE" ]; then
    cwebp -quiet -q 82 -resize 1600 0 "$M4_PRE" -o "$OUT/meizhu4/${id}_pre.webp"
    printf "✓ meizhu4/%s_pre.webp  %s\n" "$id" "$(basename "$M4_PRE")"
  else
    echo "  (缺 1_原片三视图: $dir)"
  fi
  # 艺术优化三视图（宽幅 → 宽 1600；滑块 after 层）；后缀"2"为替换新版，显式优先
  M4_SAN="$SRC_M4/$dir/2_艺术优化设计2.png"
  [ -f "$M4_SAN" ] || M4_SAN="$SRC_M4/$dir/2_艺术优化设计.png"
  if [ -f "$M4_SAN" ]; then
    cwebp -quiet -q 82 -resize 1600 0 "$M4_SAN" -o "$OUT/meizhu4/${id}_san.webp"
    printf "✓ meizhu4/%s_san.webp  %s\n" "$id" "$(basename "$M4_SAN")"
  else
    echo "  (缺 2_艺术优化设计: $dir)"
  fi
  # 艺术优化四视图板（native；兼容 png/jpeg 两种格式）
  M4_SI="$(ls "$SRC_M4/$dir"/3_艺术优化设计.png "$SRC_M4/$dir"/3_艺术优化设计.jpeg 2>/dev/null | head -1 || true)"
  if [ -n "$M4_SI" ]; then
    cwebp -quiet -q 85 "$M4_SI" -o "$OUT/meizhu4/${id}_si.webp"
    printf "✓ meizhu4/%s_si.webp\n" "$id"
  elif [ -f "$SRC_M4/$dir/3_艺术优化设计（codex）.png" ]; then
    cwebp -quiet -q 85 "$SRC_M4/$dir/3_艺术优化设计（codex）.png" -o "$OUT/meizhu4/${id}_si.webp"
    printf "✓ meizhu4/%s_si.webp (codex 版)\n" "$id"
  else
    echo "  (缺四视图板: $dir)"
  fi
done
echo "== 画廊展示 → showcase/ =="
GROUP_SRC="$IP/02_角色素材/02_卡卡虎大冒险/00_卡卡虎大冒险_形象图_凤凰网新闻.png"
if [ -f "$GROUP_SRC" ]; then
  convert "$GROUP_SRC" "$OUT/showcase/kaka_group.webp"
else
  echo "  (跳过：群像图源不在原位置，保留现有 kaka_group.webp)"
fi

echo ""
echo "总输出体积：$(du -sh "$OUT" | cut -f1)"
