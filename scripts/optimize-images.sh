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
SRC_AIGC="$IP/03_AIGC生成物/02_卡卡虎角色三视图"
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

echo "== 官方立绘 → official.webp（白底压平）=="
for row in "${MAP[@]}"; do
  IFS='|' read -r id _ official <<< "$row"
  convert "$SRC_OFFICIAL/$official" "$OUT/characters/$id/official.webp" flatten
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
  "xiaojingling|04_小精灵_鲸鲨宝宝|2_角色设定板_无护目镜.png|board"
  "jingshawang|05_鲸鲨王_鲸鲨|1_全身立绘.png|fullbody"
  "jingshawang|05_鲸鲨王_鲸鲨|2_四视图设定板.png|board"
  "huazai|06_华仔_海豚|1_全身立绘.png|fullbody"
  "huazai|06_华仔_海豚|2_转面图设定板.png|board"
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

echo "== 妹猪群像帧 → meizhu/group.webp =="
convert "$SRC_MEIZHU/SC07_02末帧_17.09s_群像.png" "$OUT/meizhu/group.webp"

echo ""
echo "总输出体积：$(du -sh "$OUT" | cut -f1)"
