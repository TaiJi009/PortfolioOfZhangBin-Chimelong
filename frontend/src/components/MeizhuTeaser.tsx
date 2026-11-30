import { useEffect, useState } from 'react'
import CompareSlider from './CompareSlider'
import { Tag, Watermark, ZoomableImage } from './media'

/** 妹猪和朋友仔 · 9 角色名单（资产来自 meizhu4/，9/9 齐配） */
const roster = [
  { id: 'meizhu', name: '妹猪', species: '熊猫' },
  { id: 'xiaoyezi', name: '小叶子', species: '考拉' },
  { id: 'weifeng', name: '威风', species: '大象' },
  { id: 'coco', name: 'Coco', species: '黑猩猩' },
  { id: 'huahua', name: '花花', species: '树懒' },
  { id: 'zhuangzhuang', name: '壮壮', species: '山魈' },
  { id: 'sigua', name: '丝瓜', species: '小猴' },
  { id: 'nazong', name: '纳总', species: '长鼻猴' },
  { id: 'liqiu', name: '立秋', species: '犀牛' },
]

interface MeizhuMember {
  id: string
  name: string
  species: string
}

type ViewMode = 'free' | 'before' | 'after'

/** 妹猪角色详情灯箱：原片三视图 ↔ 艺术优化三视图 对比 + 四视图设定板 */
function MeizhuLightbox({
  member: m,
  onClose,
}: {
  member: MeizhuMember
  onClose: () => void
}) {
  const [zoomSrc, setZoomSrc] = useState<string | null>(null) // 点击对比滑块半边 → 放大该侧整图

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (zoomSrc) setZoomSrc(null) // 先关放大层，再关灯箱
      else onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, zoomSrc])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${m.name} 角色详情`}
    >
      <div
        className="max-h-full w-full overflow-y-auto rounded-2xl bg-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-line bg-paper/95 px-5 py-3 backdrop-blur">
          <div className="flex items-baseline gap-2">
            <h3 className="text-lg font-bold">{m.name}</h3>
            <span className="text-sm text-ink/55">{m.species} · 《妹猪和朋友仔》</span>
          </div>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="rounded-full border border-line bg-card px-3 py-1 text-sm transition hover:border-teal hover:text-teal"
          >
            ✕
          </button>
        </div>

        <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <div className="overflow-hidden rounded-xl border border-line bg-white">
              <CompareSlider
                before={`assets/meizhu4/${m.id}_pre.webp`}
                after={`assets/meizhu4/${m.id}_san.webp`}
                alt={m.name}
                beforeLabel="原片三视图"
                afterLabel="艺术优化设计"
                autoHeight
                onSideClick={(side) =>
                  setZoomSrc(`assets/meizhu4/${m.id}_${side === 'before' ? 'pre' : 'san'}.webp`)
                }
              />
            </div>
            <p className="mt-2 text-xs text-ink/50">
              拖动对比：原片三视图 ↔ 艺术优化设计 · 点击某侧可放大查看该图
            </p>
          </div>
          <figure>
            <ZoomableImage
              src={`assets/meizhu4/${m.id}_si.webp`}
              alt={`${m.name} 四视图设定板`}
              badge={
                <Tag tone="amber" pos="bl">
                  四视图设定板
                </Tag>
              }
              caption="四视图设定板 · 含背面视图/表情/线稿/拓扑"
            />
          </figure>
        </div>

        <div className="px-5 pb-5">
          <p className="text-xs leading-relaxed text-ink/45">
            官方形象版权归长隆集团所有；本页资产优化为个人求职投递用途的学习研究展示。
          </p>
        </div>
      </div>

      {zoomSrc && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setZoomSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${m.name} 对比图放大视图`}
        >
          <div className="relative max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={zoomSrc}
              alt={`${m.name} 对比图放大`}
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

export default function MeizhuTeaser() {
  const [active, setActive] = useState<MeizhuMember | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('free')
  // 全局对比联动：before 层=原片三视图，v=100 时原片完整显示；v=0 时显示艺术优化
  const forced = viewMode === 'before' ? 100 : viewMode === 'after' ? 0 : null
  const toggleView = (m: Exclude<ViewMode, 'free'>) =>
    setViewMode((cur) => (cur === m ? 'free' : m))

  return (
    <section id="meizhu" className="scroll-mt-20 border-y border-line bg-card/60 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
              第一 IP 轨 · 初版资产已上线
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">妹猪和朋友仔 · 艺术优化设计</h2>
            <p className="mt-4 leading-relaxed text-ink/70">
              基于官方 AI 短片《妹猪和朋友仔》的 9 个角色，进行涵盖毛发质感、造型语言、配色与
              表情表演的多维度「动物城」倾向艺术优化设计：原片三视图 → 艺术优化三视图 →
              四视图设定板全量上线，真演绎版造型与背面视图持续优化中。
            </p>
            <ul className="mt-5 space-y-1.5 text-sm text-ink/60">
              <li>· 妹猪（熊猫顶流）· 小叶子（考拉）· 威风（大象）等 9 角色</li>
              <li>· 从动物习性推导动作与喜剧点（对标《疯狂动物城》表演感）</li>
              <li>· 卡片可左右拖动对比原片与艺术优化，点击查看四视图设定板</li>
            </ul>
            {/* 原 IP 官网来源（可点击跳转） */}
            <p className="mt-4 text-xs text-ink/50">
              原 IP 来源：大熊猫妹猪 · 长隆野生动物世界
              <a
                href="https://www.chimelong.com/gz/safaripark/"
                target="_blank"
                rel="noreferrer"
                className="ml-1 text-teal underline decoration-teal/40 transition hover:decoration-teal"
              >
                长隆野生动物世界官网 ↗
              </a>
            </p>
            <div className="mt-5 flex items-center gap-2">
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
                原片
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
                艺术优化
              </button>
            </div>
          </div>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-lg">
              {/* 版权保护：禁右键（全局）+ 禁下载按钮 + 禁画中画；preload="none" 按需加载 */}
              <video
                controls
                preload="none"
                poster="assets/meizhu/group.webp"
                src="assets/meizhu/mv.mp4"
                controlsList="nodownload"
                disablePictureInPicture
                className="w-full"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-ink/55">
              官方 AI 短片《妹猪和朋友仔》MV 正片 · 点击播放（封面为群像帧）
            </figcaption>
          </figure>
        </div>

        {/* 9 角色卡片网格：原片三视图 ↔ 艺术优化三视图 对比滑块 */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roster.map((m) => (
            <article
              key={m.id}
              className="group overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition hover:shadow-md"
            >
              <button className="block w-full text-left" onClick={() => setActive(m)}>
                <div className="relative aspect-[16/9]">
                  <CompareSlider
                    before={`assets/meizhu4/${m.id}_pre.webp`}
                    after={`assets/meizhu4/${m.id}_san.webp`}
                    alt={m.name}
                    beforeLabel="原片三视图"
                    afterLabel="艺术优化设计"
                    forced={forced}
                  />
                </div>
                <div className="border-t border-line p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold">{m.name}</h3>
                    <span className="text-xs text-ink/50">{m.species}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="rounded-full bg-teal-soft px-2 py-0.5 text-[11px] text-teal">
                      第一 IP 轨
                    </span>
                    <span className="rounded-full bg-paper px-2 py-0.5 text-[11px] text-ink/60">
                      四视图设定板
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {active && <MeizhuLightbox member={active} onClose={() => setActive(null)} />}
    </section>
  )
}
