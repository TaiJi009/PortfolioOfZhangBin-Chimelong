import { useEffect, useState, type ReactNode } from 'react'

/** 平铺文字水印（黑白双层，深浅底色均可见） */
const WM_TEXT = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><text x='100' y='70' font-size='13' fill='#ffffff' fill-opacity='0.10' text-anchor='middle' transform='rotate(-22 100 70)' font-family='PingFang SC, sans-serif'>张滨作品集 · 求职投递</text><text x='100' y='70' font-size='13' fill='#000000' fill-opacity='0.10' text-anchor='middle' transform='rotate(-22 100 70) translate(0.5 0.5)' font-family='PingFang SC, sans-serif'>张滨作品集 · 求职投递</text></svg>`,
)
export const WM_STYLE = { backgroundImage: `url("data:image/svg+xml,${WM_TEXT}")` }

export function Watermark() {
  return <div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={WM_STYLE} />
}

export function Tag({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'teal' | 'amber' }) {
  const cls =
    tone === 'teal' ? 'bg-teal text-white' : tone === 'amber' ? 'bg-amber text-white' : 'bg-black/55 text-white'
  return (
    <span className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${cls}`}>
      {children}
    </span>
  )
}

/** 可点击全屏放大的图片（Esc / 点击遮罩关闭，含水印） */
export function ZoomableImage({
  src,
  alt,
  badge,
  caption,
  frameClass = '',
  imgClass = 'w-full',
  heightClass,
  fill = false,
}: {
  src: string | null
  alt: string
  badge?: ReactNode
  caption?: string
  frameClass?: string
  imgClass?: string
  heightClass?: string
  /** 填充模式：图框撑满父容器高度（用于左右对齐布局），图完整居中显示 */
  fill?: boolean
}) {
  const [zoom, setZoom] = useState(false)

  useEffect(() => {
    if (!zoom) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoom])

  return (
    <>
      <button
        onClick={() => src && setZoom(true)}
        aria-label={`放大查看${alt}`}
        className={`relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-card ${
          fill ? 'h-full min-h-0' : ''
        } ${frameClass}`}
      >
        {src ? (
          fill ? (
            <span className="absolute inset-0 flex items-center justify-center p-2">
              <img
                src={src}
                alt={alt}
                className="max-h-full max-w-full object-contain"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </span>
          ) : (
            <img
              src={src}
              alt={alt}
              className={heightClass ? `${heightClass} w-full object-contain` : imgClass}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          )
        ) : (
          <div className={`flex w-full items-center justify-center bg-paper ${heightClass ?? 'h-56'}`}>
            <span className="text-sm text-ink/35">待补</span>
          </div>
        )}
        <Watermark />
        {badge}
        {src && (
          <span className="absolute bottom-2 right-2 z-20 rounded-full bg-black/55 px-2.5 py-1 text-[11px] text-white">
            🔍 点击放大
          </span>
        )}
      </button>
      {caption && <figcaption className="mt-2 text-xs text-ink/50">{caption}</figcaption>}

      {zoom && src && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setZoom(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} 放大视图`}
        >
          <div className="relative max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={src}
              alt={alt}
              className="max-h-[88vh] w-auto max-w-full rounded-lg"
              draggable={false}
            />
            <Watermark />
            <button
              onClick={() => setZoom(false)}
              aria-label="关闭放大视图"
              className="absolute right-3 top-3 z-20 rounded-full bg-black/60 px-3 py-1.5 text-sm text-white transition hover:bg-black/80"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  )
}
