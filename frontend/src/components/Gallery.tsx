import { useEffect, useState } from 'react'
import CompareSlider from './CompareSlider'
import { characters, groupMeta, type Character, type Group } from '../data/characters'

type Filter = 'all' | Group
type ViewMode = 'free' | 'before' | 'after'

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: '全部 14 角色' },
  { key: 'land', label: '陆地主角团' },
  { key: 'ocean', label: '海洋王国' },
]

/** 平铺文字水印（灯箱大图防下载用，CSS 层叠加；黑白双层保证深浅底色均可见） */
const WM_TEXT = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><text x='100' y='70' font-size='13' fill='#ffffff' fill-opacity='0.10' text-anchor='middle' transform='rotate(-22 100 70)' font-family='PingFang SC, sans-serif'>张滨作品集 · 求职投递</text><text x='100' y='70' font-size='13' fill='#000000' fill-opacity='0.10' text-anchor='middle' transform='rotate(-22 100 70) translate(0.5 0.5)' font-family='PingFang SC, sans-serif'>张滨作品集 · 求职投递</text></svg>`,
)
const WM_STYLE = { backgroundImage: `url("data:image/svg+xml,${WM_TEXT}")` }

function Watermark() {
  return <div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={WM_STYLE} />
}

function matches(c: Character, f: Filter) {
  return f === 'all' || c.group === f
}

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('free')
  const [active, setActive] = useState<Character | null>(null)
  const shown = characters.filter((c) => matches(c, filter))
  // 全局对比联动：一键切换（before 层=原形象，v=100 时原形象完整显示；v=0 时显示资产优化）
  const forced = viewMode === 'before' ? 100 : viewMode === 'after' ? 0 : null
  const toggleView = (m: Exclude<ViewMode, 'free'>) =>
    setViewMode((cur) => (cur === m ? 'free' : m))

  return (
    <section id="gallery" className="scroll-mt-20 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
              第二 IP 轨 · 已上线
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              《卡卡虎大冒险》· 角色IP美术资产优化
            </h2>
            <p className="mt-2 text-sm text-ink/55">
              角色资产画廊 · 14 角色全覆盖 · 左右拖动对比，点击查看设定板大图
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              长隆原创动画《卡卡虎大冒险》剧目角色：卡卡、琦琦、波比三位陆地主角，
              与鲸鲨王、华仔、白露娃、土豆先生等 11 位海洋王国角色。
              以官方立绘为原形象基准，逐角色完成「原形象 → IP美术资产设计优化 →
              全身立绘 + 视图设定板」的资产落地。
            </p>
            {/* 原 IP 官网来源（可点击跳转） */}
            <p className="mt-3 text-xs text-ink/50">
              原 IP 来源：
              <a
                href="https://www.chimelong.com/group/star/"
                target="_blank"
                rel="noreferrer"
                className="ml-1 text-teal underline decoration-teal/40 transition hover:decoration-teal"
              >
                长隆集团官网 · 明星页（14 角色形象）↗
              </a>
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`rounded-full border px-4 py-1.5 text-sm transition ${
                      filter === f.key
                        ? 'border-ink bg-ink text-paper'
                        : 'border-line bg-card text-ink/70 hover:border-teal hover:text-teal'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink/45">一键切换</span>
                <button
                  onClick={() => toggleView('before')}
                  aria-pressed={viewMode === 'before'}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${
                    viewMode === 'before'
                      ? 'border-amber bg-amber text-white'
                      : 'border-line bg-card text-ink/70 hover:border-amber hover:text-amber'
                  }`}
                >
                  原形象
                </button>
                <button
                  onClick={() => toggleView('after')}
                  aria-pressed={viewMode === 'after'}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${
                    viewMode === 'after'
                      ? 'border-teal bg-teal text-white'
                      : 'border-line bg-card text-ink/70 hover:border-teal hover:text-teal'
                  }`}
                >
                  资产优化
                </button>
              </div>
            </div>
          </div>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-lg">
              <img
                src="assets/showcase/kaka_group.webp"
                alt="《卡卡虎大冒险》官方群像海报"
                className="w-full"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-ink/55">
              《卡卡虎大冒险》官方群像海报 · 长隆原创动画
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((c) => (
            <article
              key={c.id}
              className="group overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition hover:shadow-md"
            >
              <button className="block w-full text-left" onClick={() => setActive(c)}>
                <div className="relative aspect-[4/5]">
                  {c.fullbody ? (
                    <CompareSlider
                      before={c.official}
                      after={c.fullbody}
                      alt={c.name}
                      forced={forced}
                    />
                  ) : (
                    <>
                      <img
                        src={c.official}
                        alt={`${c.name} · 原形象`}
                        className="absolute inset-0 h-full w-full object-contain p-1"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute right-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] text-white">
                        设定板版
                      </span>
                    </>
                  )}
                </div>
                <div className="border-t border-line p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold">{c.name}</h3>
                    <span className="text-xs text-ink/50">{c.species}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] ${groupMeta[c.group].chip}`}
                    >
                      {groupMeta[c.group].label}
                    </span>
                    <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] text-ink/60">
                      {c.boardType ?? '设定板待补'}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {active && <Lightbox character={active} onClose={() => setActive(null)} forced={forced} />}
    </section>
  )
}

function Lightbox({
  character: c,
  onClose,
  forced,
}: {
  character: Character
  onClose: () => void
  forced: number | null
}) {
  const [zoom, setZoom] = useState(false)
  const [zoomSrc, setZoomSrc] = useState<string | null>(null) // 对比滑块点击半边 → 放大该侧整图
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (zoomSrc) setZoomSrc(null)
      else if (zoom) setZoom(false)
      else onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, zoom, zoomSrc])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${c.name} 角色详情`}
    >
      <div
        className="max-h-full w-full overflow-y-auto rounded-2xl bg-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-line bg-paper/95 px-5 py-3 backdrop-blur">
          <div className="flex items-baseline gap-2">
            <h3 className="text-lg font-bold">{c.name}</h3>
            <span className="text-sm text-ink/55">
              {c.species} · {groupMeta[c.group].label}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="rounded-full border border-line bg-card px-3 py-1 text-sm transition hover:border-teal hover:text-teal"
          >
            ✕
          </button>
        </div>

        {/* 左右布局：左边原形象↔资产优化对比，右边设定板 */}
        <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            {c.fullbody ? (
            <div className="overflow-hidden rounded-xl border border-line bg-white">
              <CompareSlider
                before={c.official}
                after={c.fullbody}
                alt={c.name}
                forced={forced}
                autoHeight
                onSideClick={(side) => setZoomSrc(side === 'before' ? c.official : (c.fullbody ?? null))}
              />
            </div>
            ) : (
              <div className="h-64 overflow-hidden rounded-xl border border-line bg-white sm:h-80 lg:h-60">
                <img
                  src={c.official}
                  alt={`${c.name} · 原形象`}
                  className="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
            )}
            <p className="mt-2 text-xs text-ink/50">
              {c.fullbody
                ? '拖动对比：原形象 ↔ 资产优化 · 点击某侧可放大查看该图'
                : '原形象（全身立绘制作中）'}
            </p>
          </div>

          {c.board && (
            <figure>
              <button
                onClick={() => setZoom(true)}
                aria-label={`放大查看${c.boardType}`}
                className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-card"
              >
                <img
                  src={c.board}
                  alt={`${c.name} ${c.boardType}`}
                  className="w-full"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <Watermark />
              </button>
              <figcaption className="mt-2 text-xs text-ink/50">{c.boardType}</figcaption>
            </figure>
          )}
        </div>

        <div className="space-y-4 px-5 pb-5">
          {c.note && (
            <p className="rounded-xl border border-amber/30 bg-amber-soft px-4 py-3 text-sm text-ink/75">
              备注：{c.note}
            </p>
          )}
          <p className="text-xs leading-relaxed text-ink/45">
            官方形象版权归长隆集团所有；本页资产优化为个人求职投递用途的学习研究展示。
          </p>
        </div>
      </div>

      {zoom && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setZoom(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${c.boardType}放大视图`}
        >
          <div
            className="relative max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={c.board ?? ''}
              alt={`${c.name} ${c.boardType}`}
              className="max-h-[85vh] w-auto max-w-full rounded-lg"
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

      {zoomSrc && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setZoomSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${c.name} 对比图放大视图`}
        >
          <div className="relative max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={zoomSrc}
              alt={`${c.name} 对比图放大`}
              className="max-h-[88vh] w-auto max-w-full rounded-lg"
              draggable={false}
            />
            <Watermark />
            <button
              onClick={() => setZoomSrc(null)}
              aria-label="关闭放大视图"
              className="absolute right-3 top-3 z-20 rounded-full bg-black/60 px-3 py-1.5 text-sm text-white transition hover:bg-black/80"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
