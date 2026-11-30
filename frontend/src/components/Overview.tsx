import type { ReactNode } from 'react'
import { characters, groupMeta } from '../data/characters'

/** 妹猪和朋友仔 · 9 角色名单（四视图资产来自 meizhu4/） */
const meizhuRoster = [
  { id: 'meizhu', name: '妹猪', species: '熊猫', remark: '主角 · 另有 codex 版资产优化', hasSi: true },
  { id: 'xiaoyezi', name: '小叶子', species: '考拉', remark: '', hasSi: false },
  { id: 'weifeng', name: '威风', species: '大象', remark: '', hasSi: true },
  { id: 'coco', name: 'Coco', species: '黑猩猩', remark: '', hasSi: true },
  { id: 'huahua', name: '花花', species: '树懒', remark: '', hasSi: true },
  { id: 'zhuangzhuang', name: '壮壮', species: '山魈', remark: '', hasSi: true },
  { id: 'sigua', name: '丝瓜', species: '小猴', remark: '', hasSi: true },
  { id: 'nazong', name: '纳总', species: '长鼻猴', remark: '', hasSi: true },
  { id: 'liqiu', name: '立秋', species: '犀牛', remark: '', hasSi: true },
]

/** 平铺文字水印（黑白双层，深浅底色均可见） */
const WM_TEXT = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='140'><text x='100' y='70' font-size='13' fill='#ffffff' fill-opacity='0.10' text-anchor='middle' transform='rotate(-22 100 70)' font-family='PingFang SC, sans-serif'>张滨作品集 · 求职投递</text><text x='100' y='70' font-size='13' fill='#000000' fill-opacity='0.10' text-anchor='middle' transform='rotate(-22 100 70) translate(0.5 0.5)' font-family='PingFang SC, sans-serif'>张滨作品集 · 求职投递</text></svg>`,
)
const WM_STYLE = { backgroundImage: `url("data:image/svg+xml,${WM_TEXT}")` }

function Watermark() {
  return <div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={WM_STYLE} />
}

function Tag({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'teal' | 'amber' }) {
  const cls =
    tone === 'teal' ? 'bg-teal text-white' : tone === 'amber' ? 'bg-amber text-white' : 'bg-black/55 text-white'
  return (
    <span className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${cls}`}>
      {children}
    </span>
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white sm:h-80">
      {children}
      <Watermark />
    </div>
  )
}

interface Col {
  tag: string
  tone?: 'dark' | 'teal' | 'amber'
  src: string | null
  alt: string
  cap: string
}

/** 三列展块：从左到右 = 原形象 → IP美术资产设计优化 → 四视图设定板 */
function TripleBlock({
  name,
  meta,
  cols,
  foot,
}: {
  name: string
  meta: ReactNode
  cols: Col[]
  foot?: ReactNode
}) {
  return (
    <div className="mt-12 first:mt-6">
      <div className="flex flex-wrap items-baseline gap-2">
        <h4 className="text-xl font-bold">{name}</h4>
        {meta}
      </div>
      <div className="mt-3 grid gap-4 md:grid-cols-3">
        {cols.map((col) => (
          <figure key={col.tag}>
            <Frame>
              <Tag tone={col.tone}>{col.tag}</Tag>
              {col.src ? (
                <img
                  src={col.src}
                  alt={col.alt}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              ) : (
                <span className="text-sm text-ink/35">待补</span>
              )}
            </Frame>
            <figcaption className="mt-2 text-xs text-ink/50">{col.cap}</figcaption>
          </figure>
        ))}
      </div>
      {foot}
    </div>
  )
}

export default function Overview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
        资产总览 · 两条 IP 轨
      </span>
      <h2 className="mt-4 text-2xl font-bold sm:text-3xl">剧目资产展陈总表</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/60">
        两个剧目角色资产从上到下逐一大图展陈，从左到右依次为：
        原形象（官方基准）→ IP美术资产设计优化 → 四视图设定板，并标注当前完成度与后续规划。
      </p>

      {/* 剧目一：卡卡虎大冒险 */}
      <div
        id="ov-kaka"
        className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-8 scroll-mt-24"
      >
        <h3 className="text-xl font-bold">《卡卡虎大冒险》· 14 角色</h3>
        <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-[11px] font-medium text-teal">
          已完成 · 资产齐配
        </span>
      </div>
      {characters.map((c) => (
        <TripleBlock
          key={c.id}
          name={c.name}
          meta={
            <>
              <span className="text-sm text-ink/55">{c.species}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${groupMeta[c.group].chip}`}>
                {groupMeta[c.group].label}
              </span>
            </>
          }
          cols={[
            { tag: '原形象', src: c.official, alt: `${c.name} 原形象`, cap: '官方立绘 · 对比基准' },
            {
              tag: 'IP美术资产优化 · 全身立绘',
              tone: 'teal',
              src: c.fullbody ?? null,
              alt: `${c.name} 优化全身立绘`,
              cap: '全身立绘 · IP美术资产设计优化',
            },
            {
              tag: c.boardType ?? '四视图设定板',
              tone: 'amber',
              src: c.board ?? null,
              alt: `${c.name} ${c.boardType ?? '设定板'}`,
              cap: '视图设定板 · 含背面视图',
            },
          ]}
          foot={c.note ? <p className="mt-2 text-xs text-amber">{c.note}</p> : undefined}
        />
      ))}
      <p className="mt-6 rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink/60">
        规划：14/14 角色已完成「原形象 → IP美术资产设计优化 → 资产化」全流程；下一步为 14 大锤设定板高清重制
        与风格矩阵扩展。
      </p>

      {/* 剧目二：妹猪和朋友仔 */}
      <div
        id="ov-meizhu"
        className="mt-16 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-8 scroll-mt-24"
      >
        <h3 className="text-xl font-bold">《妹猪和朋友仔》· 9 角色</h3>
        <span className="inline-block rounded-full bg-amber-soft px-3 py-1 text-[11px] font-medium text-amber">
          制作中 · 初版完成
        </span>
      </div>
      {meizhuRoster.map((m) => (
        <TripleBlock
          key={m.id}
          name={m.name}
          meta={<span className="text-sm text-ink/55">{m.species}</span>}
          cols={[
            {
              tag: '原形象 · 全身立绘',
              src: `assets/meizhu4/${m.id}_official.webp`,
              alt: `${m.name} 原片全身立绘`,
              cap: '官方 AI 短片原片 · 对比基准',
            },
            {
              tag: 'IP美术资产优化 · 三视图',
              tone: 'teal',
              src: `assets/meizhu4/${m.id}_san.webp`,
              alt: `${m.name} 毛发化三视图`,
              cap: '「动物城」倾向毛发化',
            },
            {
              tag: '四视图设定板',
              tone: 'amber',
              src: m.hasSi ? `assets/meizhu4/${m.id}_si.webp` : null,
              alt: `${m.name} 四视图设定板`,
              cap: m.hasSi ? '四视图设定板' : '四视图待补',
            },
          ]}
          foot={m.remark ? <p className="mt-2 text-xs text-amber">{m.remark}</p> : undefined}
        />
      ))}
      <p className="mt-6 rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink/60">
        规划：真演绎版造型、背面视图与一致性攻关推进中，完成后在主页画廊正式上线。
      </p>
    </section>
  )
}
