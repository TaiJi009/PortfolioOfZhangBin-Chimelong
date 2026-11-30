import { useState } from 'react'

interface Props {
  before: string
  after: string
  alt: string
  beforeLabel?: string
  afterLabel?: string
}

/** 原形象 ↔ 再设计 对比滑块：拖动分割线，左右两个图层层叠裁切 */
export default function CompareSlider({
  before,
  after,
  alt,
  beforeLabel = '原形象',
  afterLabel = '再设计',
}: Props) {
  const [v, setV] = useState(50)

  return (
    <div className="relative h-full w-full cursor-ew-resize select-none overflow-hidden bg-[#efece7]">
      <img
        src={after}
        alt={alt}
        className="absolute inset-0 h-full w-full object-contain p-1"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
        <img
          src={before}
          alt={`${alt} · 原形象`}
          className="absolute inset-0 h-full w-full object-contain p-1"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>

      {/* 分割线与手柄 */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${v}%` }}>
        <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90 shadow-sm" />
        <div className="absolute top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[11px] font-bold text-ink shadow-md">
          ⇄
        </div>
      </div>

      <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] text-white">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-teal px-2 py-0.5 text-[11px] text-white">
        {afterLabel}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={v}
        aria-label={`对比滑块：${alt}`}
        onChange={(e) => setV(Number(e.target.value))}
        className="absolute inset-0 h-full w-full opacity-0"
      />
    </div>
  )
}
