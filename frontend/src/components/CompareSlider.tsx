import { useEffect, useRef, useState } from 'react'

interface Props {
  before: string
  after: string
  alt: string
  beforeLabel?: string
  afterLabel?: string
}

/**
 * 原形象 ↔ 再设计 对比滑块。
 * 两层图像渲染在同一个「按 after 宽高比计算的内框」里，几何完全同步，
 * 上层（原形象）可完整盖住底层（再设计），不再错位露出。
 * 管线已把官方立绘 pad 到对应全身立绘的宽高比，两层比例一致。
 */
export default function CompareSlider({
  before,
  after,
  alt,
  beforeLabel = '原形象',
  afterLabel = '再设计',
}: Props) {
  const [v, setV] = useState(50)
  const [ratio, setRatio] = useState<number | null>(null) // after 图 natural 宽高比
  const [box, setBox] = useState<{ w: number; h: number } | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  // 容器尺寸或比例变化时，重算 contain 内框尺寸
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const fit = () => {
      const cw = el.clientWidth
      const ch = el.clientHeight
      if (!cw || !ch) return
      const r = ratio ?? cw / ch // 未加载完成时铺满容器
      if (cw / ch > r) setBox({ w: Math.round(ch * r), h: ch })
      else setBox({ w: cw, h: Math.round(cw / r) })
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ratio])

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full select-none overflow-hidden bg-white"
    >
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: box?.w ?? '100%', height: box?.h ?? '100%' }}
      >
        <img
          src={after}
          alt={alt}
          onLoad={(e) =>
            setRatio(
              e.currentTarget.naturalWidth / e.currentTarget.naturalHeight,
            )
          }
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <img
            src={before}
            alt={`${alt} · 原形象`}
            className="absolute inset-0 h-full w-full object-cover"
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
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={v}
        aria-label={`对比滑块：${alt}`}
        onChange={(e) => setV(Number(e.target.value))}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}
