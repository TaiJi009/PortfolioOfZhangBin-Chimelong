import { useEffect, useRef, useState } from 'react'

interface Props {
  before: string
  after: string
  alt: string
  beforeLabel?: string
  afterLabel?: string
  /** 全局联动值：非 null 时滑块统一切到该位置（0=原形象，100=资产优化） */
  forced?: number | null
  /** 灯箱内使用：纯点击（未拖动）落在某半边时回调该侧，事件不再冒泡给外层 */
  onSideClick?: (side: 'before' | 'after') => void
  /** 自适应高度：容器按 after 图宽高比自动撑高（CSS aspect-ratio），图像左右撑满不留白 */
  autoHeight?: boolean
}

const DRAG_THRESHOLD = 5 // px：位移超过此值算拖动，否则算点击

/**
 * 原形象 ↔ 资产优化 对比滑块。
 * - 两层图像渲染在同一个「按 after 宽高比计算的内框」里，几何完全同步，
 *   上层（原形象）可完整盖住底层（资产优化），不再错位露出。
 * - 交互：拖动 = 调节分割线（松手不会触发外层卡片的点击）；
 *   纯点击 = 不动分割线，click 正常冒泡给外层卡片打开详情。
 * - forced：受全局「原形象/资产优化」按钮控制，一键统一切换所有滑块。
 */
export default function CompareSlider({
  before,
  after,
  alt,
  beforeLabel = '原形象',
  afterLabel = '资产优化',
  forced = null,
  onSideClick,
  autoHeight = false,
}: Props) {
  const [v, setV] = useState(50)
  const [hy, setHy] = useState(50) // 手柄纵向位置（%），拖动时跟随鼠标 y
  const [ratio, setRatio] = useState<number | null>(null) // after 图 natural 宽高比
  const [box, setBox] = useState<{ w: number; h: number } | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x0: number; y0: number; moved: boolean } | null>(null)
  const justDragged = useRef(false)

  // 全局联动：forced 变化时统一切换
  useEffect(() => {
    if (forced !== null) setV(forced)
  }, [forced])

  // 容器尺寸或比例变化时，重算 contain 内框尺寸
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const fit = () => {
      if (autoHeight) return // aspect-ratio 交给 CSS，内框直接铺满容器（无留白）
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
  }, [ratio, autoHeight])

  const clamp = (x: number) => Math.min(100, Math.max(0, x))

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x0: e.clientX, y0: e.clientY, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const st = drag.current
    if (!st) return
    // x 或 y 位移超阈值都算拖动（手柄要跟随鼠标 y 轴）
    if (Math.abs(e.clientX - st.x0) > DRAG_THRESHOLD || Math.abs(e.clientY - st.y0) > DRAG_THRESHOLD)
      st.moved = true
    if (st.moved) {
      const rect = wrapRef.current?.getBoundingClientRect()
      if (rect) {
        setV(clamp(((e.clientX - rect.left) / rect.width) * 100))
        // 手柄 y 轴跟随鼠标（相对 contain 内框居中位置）
        const bh = box?.h ?? rect.height
        const bTop = rect.top + (rect.height - bh) / 2
        setHy(clamp(((e.clientY - bTop) / bh) * 100))
      }
    }
  }
  const onPointerUp = () => {
    if (drag.current?.moved) {
      // 拖动结束后的 click 不应冒泡给卡片（点击图片才进详情）
      justDragged.current = true
      setTimeout(() => (justDragged.current = false), 0)
    }
    drag.current = null
  }
  const onClickCapture = (e: React.MouseEvent) => {
    if (justDragged.current) {
      e.stopPropagation()
      e.preventDefault()
    } else if (onSideClick) {
      // 灯箱模式：点击落在哪半边就放大查看哪一侧整图（不冒泡给外层卡片）
      const rect = wrapRef.current?.getBoundingClientRect()
      if (!rect) return
      const bw = box?.w ?? rect.width // contain 内框宽（分割线按它定位）
      const boxLeft = rect.left + (rect.width - bw) / 2
      const side: 'before' | 'after' =
        e.clientX < boxLeft + (bw * v) / 100 ? 'before' : 'after'
      e.stopPropagation()
      e.preventDefault()
      onSideClick(side)
    }
  }

  return (
    <div
      ref={wrapRef}
      className={
        autoHeight
          ? 'relative w-full cursor-ew-resize select-none overflow-hidden bg-white'
          : 'relative h-full w-full cursor-ew-resize select-none overflow-hidden bg-white'
      }
      style={autoHeight && ratio ? { aspectRatio: String(ratio) } : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onClickCapture={onClickCapture}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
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
            className="absolute inset-0 h-full w-full object-contain"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>

        {/* 分割线与手柄 */}
        <div className="absolute inset-y-0" style={{ left: `${v}%` }}>
          <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90 shadow-sm" />
          <div
            className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[11px] font-bold text-ink shadow-md"
            style={{ top: `${hy}%` }}
          >
            ⇄
          </div>
        </div>

        <span className="absolute left-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] text-white">
          {beforeLabel}
        </span>
        <span className="absolute right-2 top-2 rounded-full bg-teal px-2 py-0.5 text-[11px] text-white">
          {afterLabel}
        </span>
      </div>

      {/* 键盘可达性：视觉交互走 pointer，此 input 仅服务键盘用户 */}
      <input
        type="range"
        min={0}
        max={100}
        value={v}
        aria-label={`对比滑块：${alt}`}
        onChange={(e) => setV(Number(e.target.value))}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />
    </div>
  )
}
