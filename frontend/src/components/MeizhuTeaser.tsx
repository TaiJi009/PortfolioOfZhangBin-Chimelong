import { ZoomableImage, Tag } from './media'

/** 妹猪和朋友仔 · 9 角色名单（四视图板来自 meizhu4/，小叶子待补） */
const roster = [
  { id: 'meizhu', name: '妹猪', hasSi: true },
  { id: 'xiaoyezi', name: '小叶子', hasSi: false },
  { id: 'weifeng', name: '威风', hasSi: true },
  { id: 'coco', name: 'Coco', hasSi: true },
  { id: 'huahua', name: '花花', hasSi: true },
  { id: 'zhuangzhuang', name: '壮壮', hasSi: true },
  { id: 'sigua', name: '丝瓜', hasSi: true },
  { id: 'nazong', name: '纳总', hasSi: true },
  { id: 'liqiu', name: '立秋', hasSi: true },
]

export default function MeizhuTeaser() {
  return (
    <section id="meizhu" className="scroll-mt-20 border-y border-line bg-card/60 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">
              第二 IP 轨 · 初版资产已上线
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">妹猪和朋友仔 · 毛发化资产优化</h2>
            <p className="mt-4 leading-relaxed text-ink/70">
              基于官方 AI 短片《妹猪和朋友仔》的 9 个角色，进行毛发质感与「动物城」倾向的
              IP美术资产设计优化：原片形象、毛发化三视图与四视图设定板已全量上线，
              真演绎版造型与背面视图持续优化中。
            </p>
            <ul className="mt-5 space-y-1.5 text-sm text-ink/60">
              <li>· 妹猪（熊猫顶流）· 小叶子（考拉）· 威风（大象）等 9 角色</li>
              <li>· 从动物习性推导动作与喜剧点（对标《疯狂动物城》表演感）</li>
              <li>· 下方四视图设定板均可点击全屏放大查看</li>
            </ul>
          </div>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-lg">
              <img
                src="assets/meizhu/group.webp"
                alt="妹猪和朋友仔 · 群像帧"
                className="w-full"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-ink/55">
              官方 AI 短片《妹猪和朋友仔》群像帧 · IP美术资产设计优化基准
            </figcaption>
          </figure>
        </div>

        {/* 9 角色四视图设定板网格 */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roster.map((m) => (
            <figure key={m.id}>
              <ZoomableImage
                src={m.hasSi ? `assets/meizhu4/${m.id}_si.webp` : null}
                alt={`${m.name} 四视图设定板`}
                badge={<Tag tone="amber">{m.name} · 四视图设定板</Tag>}
                heightClass="h-48"
                imgClass="object-contain"
                caption={m.hasSi ? `${m.name} · 毛发化四视图` : `${m.name} · 四视图待补`}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
