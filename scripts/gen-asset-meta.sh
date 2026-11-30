#!/usr/bin/env bash
# 读取 public/assets 图片实际尺寸 → 生成 frontend/src/data/assets-meta.ts
# （总览页 RowBlock「左右两块等高」自适应布局依赖精确宽高比；图片更新后重跑本脚本）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ASSETS="$ROOT/frontend/public/assets"
TS="$ROOT/frontend/src/data/assets-meta.ts"

dims() { # $1=图片 → 输出 "w,h"
  sips -g pixelWidth -g pixelHeight "$1" 2>/dev/null \
    | awk '/pixelWidth/{w=$2}/pixelHeight/{h=$2}END{print w","h}'
}

emit() { # $1=文件路径或"-"  → 输出 TS 字面量
  if [ "$1" = "-" ]; then
    echo "null"
  else
    local WH; WH="$(dims "$1")"
    echo "{ w: ${WH%,*}, h: ${WH#*,} }"
  fi
}

{
  echo "// 自动生成：bash scripts/gen-asset-meta.sh（图片更新后重跑）"
  echo "/** 资产图实际尺寸（总览 RowBlock 等高布局的宽高比依据） */"
  echo "export interface AssetDims {"
  echo "  w: number"
  echo "  h: number"
  echo "}"
  echo ""
  echo "export const assetMeta: Record<"
  echo "  string,"
  echo "  { official: AssetDims; optimized: AssetDims | null; board: AssetDims | null }"
  echo "> = {"
  for f in "$ASSETS"/characters/*/official.webp; do
    d="$(dirname "$f")"
    id="$(basename "$d")"
    fb="-"; [ -f "$d/fullbody.webp" ] && fb="$d/fullbody.webp"
    bd="-"; [ -f "$d/board.webp" ] && bd="$d/board.webp"
    echo "  $id: { official: $(emit "$f"), optimized: $(emit "$fb"), board: $(emit "$bd") },"
  done
  for f in "$ASSETS"/meizhu4/*_official.webp; do
    id="$(basename "$f")"; id="${id%_official.webp}"
    d="$(dirname "$f")"
    san="$d/${id}_san.webp";  [ -f "$san" ] || san="-"
    si="$d/${id}_si.webp";    [ -f "$si" ] || si="-"
    echo "  $id: { official: $(emit "$f"), optimized: $(emit "$san"), board: $(emit "$si") },"
  done
  echo "}"
} > "$TS"

echo "✓ 已生成 $TS"
