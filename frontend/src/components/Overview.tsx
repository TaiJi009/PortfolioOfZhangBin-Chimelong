import type { ReactNode } from 'react'
import { characters, groupMeta } from '../data/characters'
import { Tag, ZoomableImage } from './media'

/** 妹猪和朋友仔 · 9 角色名单（四视图资产来自 meizhu4/） */
const meizhuRoster = [
  { id: 'meizhu', name: '妹猪', species: '熊猫', remark: '主角 · 另有 codex 版资产优化', hasSi: true },
  { id: 'xiaoyezi', name: '小叶子', species: '考拉', remark: '', hasSi: true },
  { id: 'weifeng', name: '威风', species: '大象', remark: '', hasSi: true },
  { id: 'coco', name: 'Coco', species: '黑猩猩', remark: '', hasSi: true },
  { id: 'huahua', name: '花花', species: '树懒', remark: '', hasSi: true },
  { id: 'zhuangzhuang', name: '壮壮', species: '山魈', remark: '', hasSi: true },
  { id: 'sigua', name: '丝瓜', species: '小猴', remark: '', hasSi: true },
  { id: 'nazong', name: '纳总', species: '长鼻猴', remark: '', hasSi: true },
  { id: 'liqiu', name: '立秋', species: '犀牛', remark: '', hasSi: true },
]

/**
 * 单个角色展块（参考版式）：
 * 左窄列 = 角色名 + 原形象/优化全身立绘（纵排小图）；
 * 右侧 = 四视图设定板大图横向置顶铺开。所有图点击可全屏放大。
 */
function RowBlock({
  name,
  meta,
  official,
  optimized,
  board,
  boardTag = '四视图设定板',
  boardCap = '视图设定板 · 含背面视图',
  foot,
}: {
  name: string
  meta: ReactNode
  official: string
  optimized: string | null
  board: string | null
  boardTag?: string
  boardCap?: string
  foot?: ReactNode
}) {
  return (
    <div className="mt-14 grid gap-6 first:mt-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-stretch">
      {/* 左窄列：角色信息 + 两张立绘小图纵排（整体高度与右侧大图对齐） */}
      <div className="flex flex-col">
        <div className="flex flex-wrap items-baseline gap-2">
          <h4 className="text-xl font-bold">{name}</h4>
          {meta}
        </div>
        <div className="mt-3 flex min-h-0 flex-1 flex-col justify-between gap-4">
          <figure className="flex min-h-0 flex-1 flex-col">
            <span className="min-h-0 flex-1">
              <ZoomableImage
                src={official}
                alt={`${name} 原形象`}
                badge={<Tag>原形象</Tag>}
                fill
                frameClass="rounded-xl"
              />
            </span>
            <figcaption className="mt-2 shrink-0 text-xs text-ink/50">原形象 · 官方基准</figcaption>
          </figure>
          <figure className="flex min-h-0 flex-1 flex-col">
            <span className="min-h-0 flex-1">
              <ZoomableImage
                src={optimized}
                alt={`${name} IP美术资产优化全身立绘`}
                badge={<Tag tone="teal">IP美术资产优化</Tag>}
                fill
                frameClass="rounded-xl"
              />
            </span>
            <figcaption className="mt-2 shrink-0 text-xs text-ink/50">
              全身立绘 · IP美术资产设计优化
            </figcaption>
          </figure>
        </div>
      </div>

      {/* 右侧：四视图设定板大图横向置顶 */}
      <figure className="h-fit">
        <ZoomableImage
          src={board}
          alt={`${name} ${boardTag}`}
          badge={<Tag tone="amber">{boardTag}</Tag>}
          frameClass="rounded-2xl shadow-sm"
        />
        <figcaption className="mt-2 text-xs text-ink/50">{boardCap}</figcaption>
      </figure>
      {foot && <div className="lg:col-start-2">{foot}</div>}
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
          meta={<span className="text-sm text-ink/55">{m.species}</span>}
          official={`assets/meizhu4/${m.id}_official.webp`}
          optimized={`assets/meizhu4/${m.id}_san.webp`}
          board={m.hasSi ? `assets/meizhu4/${m.id}_si.webp` : null}
          boardTag="四视图设定板"
          boardCap={m.hasSi ? '毛发化四视图设定板' : '四视图待补'}
          foot={m.remark ? <p className="text-xs text-amber">{m.remark}</p> : undefined}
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
      {characters.map((c) => (
        <RowBlock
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
