import type { ReactNode } from 'react'
import { characters, groupMeta, type Character } from '../data/characters'

/** 妹猪和朋友仔 · 9 角色名单（对比图来自 meizhu/roster/） */
const meizhuRoster = [
  { id: 'meizhu', name: '妹猪', species: '熊猫', remark: '主角 · 另有 codex 版再设计' },
  { id: 'xiaoyezi', name: '小叶子', species: '考拉', remark: '' },
  { id: 'weifeng', name: '威风', species: '大象', remark: '' },
  { id: 'coco', name: 'Coco', species: '黑猩猩', remark: '' },
  { id: 'huahua', name: '花花', species: '树懒', remark: '' },
  { id: 'zhuangzhuang', name: '壮壮', species: '山魈', remark: '' },
  { id: 'sigua', name: '丝瓜', species: '小猴', remark: '' },
  { id: 'nazong', name: '纳总', species: '长鼻猴', remark: '' },
  { id: 'liqiu', name: '立秋', species: '犀牛', remark: '' },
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
    <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white sm:h-96">
      {children}
      <Watermark />
    </div>
  )
}

/** 单个角色展块：原形象 | 再设计 并排大图 + 设定板整行铺开 */
function KakaBlock({ c }: { c: Character }) {
  return (
    <div className="mt-12 first:mt-6">
      <div className="flex flex-wrap items-baseline gap-2">
        <h4 className="text-xl font-bold">{c.name}</h4>
        <span className="text-sm text-ink/55">{c.species}</span>
        <span className={`rounded-full px-2 py-0.5 text-[11px] ${groupMeta[c.group].chip}`}>
          {groupMeta[c.group].label}
        </span>
      </div>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        <figure>
          <Frame>
            <Tag>原形象</Tag>
            <img
              src={c.official}
              alt={`${c.name} 原形象`}
              className="max-h-full max-w-full object-contain"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </Frame>
          <figcaption className="mt-2 text-xs text-ink/50">官方立绘 · 对比基准</figcaption>
        </figure>
        <figure>
          <Frame>
            <Tag tone={c.fullbody ? 'teal' : 'amber'}>{c.fullbody ? 'AI 再设计 · 全身立绘' : '全身立绘待补'}</Tag>
            <img
              src={c.fullbody ?? c.official}
              alt={`${c.name} 再设计全身立绘`}
              className="max-h-full max-w-full object-contain"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </Frame>
          <figcaption className="mt-2 text-xs text-ink/50">{c.boardType ?? '设定板待补'}</figcaption>
        </figure>
      </div>
      {c.board && (
        <figure className="relative mt-4 overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
          <Tag>{c.boardType}</Tag>
          <img
            src={c.board}
            alt={`${c.name} ${c.boardType}`}
            className="w-full"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <Watermark />
        </figure>
      )}
    </div>
  )
}

export default function Overview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
        资产总览 · 两条 IP 轨
      </span>
      <h2 className="mt-4 text-2xl font-bold sm:text-3xl">剧目资产展陈总表</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/60">
        两个剧目角色资产从上到下逐一大图展陈：原形象（官方基准）与 AI 再设计资产对照，
        设定板整幅铺开，并标注当前完成度与后续规划。
      </p>

      {/* 剧目一：卡卡虎大冒险 */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-8">
        <h3 className="text-xl font-bold">《卡卡虎大冒险》· 14 角色</h3>
        <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-[11px] font-medium text-teal">
          已完成 · 资产齐配
        </span>
      </div>
      {characters.map((c) => (
        <KakaBlock key={c.id} c={c} />
      ))}
      <p className="mt-6 rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink/60">
        规划：14/14 角色已完成「原形象 → 再设计 → 资产化」全流程；下一步为 14 大锤设定板高清重制
        与风格矩阵扩展。
      </p>

      {/* 剧目二：妹猪和朋友仔 */}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-8">
        <h3 className="text-xl font-bold">《妹猪和朋友仔》· 9 角色</h3>
        <span className="inline-block rounded-full bg-amber-soft px-3 py-1 text-[11px] font-medium text-amber">
          制作中 · 初版完成
        </span>
      </div>
      {meizhuRoster.map((m) => (
        <div key={m.id} className="mt-12 first:mt-6">
          <div className="flex flex-wrap items-baseline gap-2">
            <h4 className="text-xl font-bold">{m.name}</h4>
            <span className="text-sm text-ink/55">{m.species}</span>
          </div>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <figure>
              <Frame>
                <Tag>原片形象</Tag>
                <img
                  src={`assets/meizhu/roster/${m.id}_before.webp`}
                  alt={`${m.name} 原片形象`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </Frame>
              <figcaption className="mt-2 text-xs text-ink/50">官方 AI 短片原片 · 对比基准</figcaption>
            </figure>
            <figure>
              <Frame>
                <Tag tone="teal">AI 再设计 · 毛发化</Tag>
                <img
                  src={`assets/meizhu/roster/${m.id}_after.webp`}
                  alt={`${m.name} 毛发化再设计`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </Frame>
              <figcaption className="mt-2 text-xs text-ink/50">「动物城」倾向毛发化再设计</figcaption>
            </figure>
          </div>
          {m.remark && (
            <p className="mt-2 text-xs text-amber">{m.remark}</p>
          )}
        </div>
      ))}
      <p className="mt-6 rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink/60">
        规划：真演绎版造型、背面视图与一致性攻关推进中，完成后在主页画廊正式上线。
      </p>
    </section>
  )
}
