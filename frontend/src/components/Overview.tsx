import type { CSSProperties, ReactNode } from 'react'
import { characters, groupMeta } from '../data/characters'
import { assetMeta } from '../data/assets-meta'
import { Tag, ZoomableImage } from './media'

/** 妹猪和朋友仔 · 9 角色名单（四视图资产来自 meizhu4/） */
const meizhuRoster = [
  { id: 'meizhu', name: '妹猪', species: '熊猫', hasSi: true },
  { id: 'xiaoyezi', name: '小叶子', species: '考拉', hasSi: true },
  { id: 'weifeng', name: '威风', species: '大象', hasSi: true },
  { id: 'coco', name: 'Coco', species: '黑猩猩', hasSi: true },
  { id: 'huahua', name: '花花', species: '树懒', hasSi: true },
  { id: 'zhuangzhuang', name: '壮壮', species: '山魈', hasSi: true },
  { id: 'sigua', name: '丝瓜', species: '小猴', hasSi: true },
  { id: 'nazong', name: '纳总', species: '长鼻猴', hasSi: true },
  { id: 'liqiu', name: '立秋', species: '犀牛', hasSi: true },
]

/** 总览展陈顺序调整：龟博士排在鲸鲨王与华仔之间（仅总览页，画廊顺序不变） */
const kakaOrdered = (() => {
  const arr = [...characters]
  const i = arr.findIndex((c) => c.id === 'guiboshi')
  if (i < 0) return arr
  const [gb] = arr.splice(i, 1)
  const j = arr.findIndex((c) => c.id === 'huazai')
  arr.splice(j, 0, gb)
  return arr
})()

/**
 * 单个角色展块（lg 等高自适应布局）：
 * 角色名横贯顶部；右侧 = 视图设定板（约占内容区 3/4 宽），其高度由自身宽高比决定；
 * 左窄列 = 原形象/优化两块纵向按 1/宽高比分摊该高度，两块加起来恰好与设定板等高铺满。
 * 依据来自 assets-meta 的真实图片尺寸；移动端退化为自然高堆叠。
 * 所有图点击可全屏放大。
 */
function RowBlock({
  name,
  meta,
  metaKey,
  official,
  optimized,
  board,
  boardTag = '四视图设定板',
  boardCap = '视图设定板 · 含背面视图',
  optimizedCap = '全身立绘 · IP美术资产设计优化',
  foot,
}: {
  name: string
  meta: ReactNode
  /** assets-meta 键（角色 id） */
  metaKey: string
  official: string
  optimized: string | null
  board: string | null
  boardTag?: string
  boardCap?: string
  optimizedCap?: string
  foot?: ReactNode
}) {
  // 统一版式 + 呼吸间距：左列固定模板占比由等高方程解出（含 24px 间距）：
  // L = (100% - G1 - G2×a3) / (Σ×a3 + 1)，G1=列间距、G2=块间距（均 24px），
  // 行高由设定板决定，左列两块按 flex-grow ∝ 1/宽高比 分摊，总高+块间距 恰等于板高。
  const m = assetMeta[metaKey]
  const inv1 = m ? m.official.h / m.official.w : 1
  const inv2 = m?.optimized ? m.optimized.h / m.optimized.w : 1
  const sumInv = inv1 + inv2
  const a3 = m?.board ? m.board.w / m.board.h : 2
  const gridVars = { '--sinv': String(sumInv), '--a3': String(a3) } as CSSProperties
  const fig1Vars = { '--fl1': String(inv1) } as CSSProperties
  const fig2Vars = { '--fl2': String(inv2) } as CSSProperties

  return (
    <div className="mt-14 first:mt-6">
      {/* 角色名 + 元信息在图块群上方 */}
      <div className="flex flex-wrap items-baseline gap-2">
        <h4 className="text-xl font-bold">{name}</h4>
        {meta}
      </div>
      <div
        className="mt-4 grid gap-6 lg:grid-cols-[calc((100%_-_24px_-_24px*var(--a3))/(var(--sinv)*var(--a3)_+_1))_minmax(0,1fr)]"
        style={gridVars}
      >
        {/* 左列：两块纵向分摊设定板高度（含 24px 块间距） */}
        <div className="flex flex-col gap-6 lg:h-full lg:min-h-0">
          <figure
            className="relative max-lg:flex-none lg:flex lg:min-h-0 lg:[flex:var(--fl1)_var(--fl1)_0%]"
            style={fig1Vars}
          >
            <ZoomableImage
              src={official}
              alt={`${name} 原形象`}
              badge={<Tag>原形象</Tag>}
              fill
              frameClass="rounded-xl"
              w={m?.official.w}
              h={m?.official.h}
            />
            <figcaption className="mt-2 text-xs text-ink/50 lg:absolute lg:bottom-1.5 lg:left-2.5 lg:mt-0 lg:rounded lg:bg-paper/85 lg:px-1.5 lg:py-0.5 lg:text-[10px]">
              原形象 · 官方基准
            </figcaption>
          </figure>
          <figure
            className="relative max-lg:flex-none lg:flex lg:min-h-0 lg:[flex:var(--fl2)_var(--fl2)_0%]"
            style={fig2Vars}
          >
            <ZoomableImage
              src={optimized}
              alt={`${name} IP美术资产设计优化`}
              badge={<Tag tone="teal">IP美术资产优化</Tag>}
              fill
              frameClass="rounded-xl"
              w={m?.optimized?.w}
              h={m?.optimized?.h}
            />
            <figcaption className="mt-2 text-xs text-ink/50 lg:absolute lg:bottom-1.5 lg:left-2.5 lg:mt-0 lg:rounded lg:bg-paper/85 lg:px-1.5 lg:py-0.5 lg:text-[10px]">
              {optimizedCap}
            </figcaption>
          </figure>
        </div>

        {/* 右侧：视图设定板大图（约占内容区 3/4 宽，高度由宽高比决定，与左列总高一致） */}
        <figure className="relative h-fit">
          <ZoomableImage
            src={board}
            alt={`${name} ${boardTag}`}
            badge={
              <Tag tone="amber" pos="bl">
                {boardTag}
              </Tag>
            }
            frameClass="rounded-2xl shadow-sm"
            w={m?.board?.w}
            h={m?.board?.h}
          />
          <figcaption className="mt-2 text-xs text-ink/50 lg:absolute lg:bottom-1.5 lg:right-2.5 lg:mt-0 lg:rounded lg:bg-paper/85 lg:px-1.5 lg:py-0.5 lg:text-[10px]">
            {boardCap}
          </figcaption>
        </figure>
      </div>
      {foot && <div className="mt-3 lg:col-start-2">{foot}</div>}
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
        《妹猪和朋友仔》与《卡卡虎大冒险》两剧目角色资产从上到下逐一展陈：
        左侧为原形象与 IP美术资产设计优化对照，右侧为四视图设定板整幅铺开；
        所有图片点击可全屏放大查看。
      </p>

      {/* 剧目一：妹猪和朋友仔（IP 第一轨） */}
      <div
        id="ov-meizhu"
        className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-8 scroll-mt-24"
      >
        <h3 className="text-xl font-bold">《妹猪和朋友仔》· 9 角色</h3>
        <span className="inline-block rounded-full bg-amber-soft px-3 py-1 text-[11px] font-medium text-amber">
          第一 IP 轨 · 初版完成 · 四视图已上线
        </span>
      </div>
      {meizhuRoster.map((m) => (
        <RowBlock
          key={m.id}
          name={m.name}
          metaKey={m.id}
          meta={<span className="text-sm text-ink/55">{m.species}</span>}
          official={`assets/meizhu4/${m.id}_official.webp`}
          optimized={`assets/meizhu4/${m.id}_san.webp`}
          board={m.hasSi ? `assets/meizhu4/${m.id}_si.webp` : null}
          boardTag="四视图设定板"
          boardCap={m.hasSi ? '艺术优化四视图设定板' : '四视图待补'}
          optimizedCap="艺术优化三视图 · IP美术资产设计优化"
        />
      ))}
      <p className="mt-6 rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink/60">
        规划：真演绎版造型、背面视图与一致性攻关推进中，完成后在主页画廊正式上线。
      </p>

      {/* 剧目二：卡卡虎大冒险（IP 第二轨） */}
      <div
        id="ov-kaka"
        className="mt-16 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-8 scroll-mt-24"
      >
        <h3 className="text-xl font-bold">《卡卡虎大冒险》· 14 角色</h3>
        <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-[11px] font-medium text-teal">
          第二 IP 轨 · 已完成 · 资产齐配
        </span>
      </div>
      {kakaOrdered.map((c) => (
        <RowBlock
          key={c.id}
          name={c.name}
          metaKey={c.id}
          meta={
            <>
              <span className="text-sm text-ink/55">{c.species}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${groupMeta[c.group].chip}`}>
                {groupMeta[c.group].label}
              </span>
            </>
          }
          official={c.official}
          optimized={c.fullbody ?? null}
          board={c.board ?? null}
          boardTag={c.boardType ?? '四视图设定板'}
          foot={c.note ? <p className="text-xs text-amber">{c.note}</p> : undefined}
        />
      ))}
      <p className="mt-6 rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink/60">
        规划：14/14 角色已完成「原形象 → IP美术资产设计优化 → 资产化」全流程；下一步为 14 大锤设定板高清重制
        与风格矩阵扩展。
      </p>
    </section>
  )
}
