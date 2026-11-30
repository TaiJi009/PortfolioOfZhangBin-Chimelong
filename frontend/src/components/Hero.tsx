const stats = [
  { n: '14', label: '角色资产优化' },
  { n: '28', label: '张 AIGC 资产' },
  { n: '2', label: '条 IP 轨' },
  { n: '4', label: '视角设定板' },
]

export default function Hero() {
  return (
    // 首页三大区（左文案 / 右主视觉 / 右下说明）构成一个整体框，左右保留网页边距
    <section id="top" className="pt-28 pb-16 sm:pt-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-stretch">
        {/* 左区：文案（字体梯度 徽章12 → 标题60 → 正文15 → 按钮14 → 数据24） */}
        <div className="flex flex-col justify-center">
          <span className="inline-block self-start rounded-full border border-line bg-card px-3 py-1 text-xs tracking-wide text-ink/60">
            长隆 · AI 美术师（资产设计）· 投递作品集
          </span>
          <h1 className="mt-6 text-4xl leading-[1.12] font-bold sm:text-6xl">
            长隆 IP 角色
            <br />
            <span className="text-red">IP 美术资产设计</span>
            <br />→ 资产落地
          </h1>
          <p className="mt-6 text-[15px] leading-7 text-ink/65">
            以「妹猪和朋友仔」「卡卡虎大冒险」两轨官方 IP 为对象：从原形象研究出发，
            读懂比例、剪影与性格符号，再经 AI 管线完成演绎优化，输出全身立绘与三视图 /
            四视图设定板，覆盖 14 个角色。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#meizhu"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition hover:bg-teal"
            >
              查看角色画廊 ↓
            </a>
            <a
              href="#process"
              className="rounded-full border border-line bg-card px-6 py-3 text-sm font-medium transition hover:border-teal hover:text-teal"
            >
              了解IP美术资产优化流程
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <dt className="text-3xl font-bold text-teal">{s.n}</dt>
                <dd className="mt-1 text-xs text-ink/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 右区：主视觉（等高自适应）+ 右下说明条 */}
        <figure className="relative flex h-full flex-col">
          <div className="flex min-h-0 flex-1 items-center overflow-hidden">
            <img
              src="assets/meizhu/hero.webp"
              alt="妹猪 · 艺术优化设计四视图设定板"
              className="h-auto max-h-full w-auto max-w-full object-contain"
              decoding="async"
              draggable={false}
            />
          </div>
          <figcaption className="mt-3 shrink-0 border-t border-line pt-3 text-xs text-ink/55">
            主视觉 · 妹猪（熊猫）艺术优化设计 · 四视图设定板（《妹猪和朋友仔》第一 IP 轨）
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
