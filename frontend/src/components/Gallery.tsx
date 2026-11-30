import { useEffect, useState } from 'react'
import CompareSlider from './CompareSlider'
import { characters, groupMeta, type Character, type Group } from '../data/characters'

type Filter = 'all' | Group

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: '全部 14 角色' },
  { key: 'land', label: '陆地主角团' },
  { key: 'ocean', label: '海洋王国' },
]

function matches(c: Character, f: Filter) {
  return f === 'all' || c.group === f
}

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<Character | null>(null)
  const shown = characters.filter((c) => matches(c, filter))

  return (
    <section id="gallery" className="scroll-mt-20 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
            主 IP 轨 · 《卡卡虎大冒险》
          </span>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">角色资产画廊 · 14 角色全覆盖</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/70">
            长隆原创动画《卡卡虎大冒险》剧目角色：卡卡、琦琦、波比三位陆地主角，
            与鲸鲨王、华仔、白露娃、土豆先生等 11 位海洋王国角色。
            以官方立绘为原形象基准，逐角色完成「原形象 → AI 演绎再设计 → 全身立绘 + 视图设定板」的资产落地；
            每张卡片可左右拖动对比，点击查看设定板大图。
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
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

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((c) => (
            <article
              key={c.id}
              className="group overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition hover:shadow-md"
            >
              <button className="block w-full text-left" onClick={() => setActive(c)}>
                <div className="relative aspect-[4/5]">
                  {c.fullbody ? (
                    <CompareSlider before={c.official} after={c.fullbody} alt={c.name} />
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

      {active && <Lightbox character={active} onClose={() => setActive(null)} />}
    </section>
  )
}

function Lightbox({ character: c, onClose }: { character: Character; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${c.name} 角色详情`}
    >
      <div
        className="max-h-full w-full max-w-4xl overflow-y-auto rounded-2xl bg-paper"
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

        <div className="space-y-6 p-5">
          {c.fullbody ? (
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-card sm:aspect-[16/9]">
              <CompareSlider before={c.official} after={c.fullbody} alt={c.name} />
            </div>
          ) : (
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-card sm:aspect-[16/9]">
              <img
                src={c.official}
                alt={`${c.name} · 原形象`}
                className="h-full w-full object-contain p-1"
              />
            </div>
          )}

          {c.board && (
            <figure>
              <figcaption className="mb-2 text-sm font-medium text-ink/70">
                {c.boardType} · 点击可放大
              </figcaption>
              <a href={c.board} target="_blank" rel="noreferrer">
                <img
                  src={c.board}
                  alt={`${c.name} ${c.boardType}`}
                  className="w-full rounded-xl border border-line bg-card"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </figure>
          )}

          {c.note && (
            <p className="rounded-xl border border-amber/30 bg-amber-soft px-4 py-3 text-sm text-ink/75">
              备注：{c.note}
            </p>
          )}

          <p className="text-xs leading-relaxed text-ink/45">
            官方形象版权归长隆集团所有；本页再设计为个人求职投递用途的学习研究展示。
          </p>
        </div>
      </div>
    </div>
  )
}
