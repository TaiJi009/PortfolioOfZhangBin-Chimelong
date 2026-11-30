const stats = [
  { n: '14', label: '角色资产优化' },
  { n: '28', label: '张 AIGC 资产' },
  { n: '2', label: '条 IP 轨' },
  { n: '4', label: '视角设定板' },
]

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-stretch">
        <div>
          <span className="inline-block rounded-full border border-line bg-card px-3 py-1 text-xs text-ink/60">
            长隆 · AI 美术师（资产设计）· 投递作品集
          </span>
          <h1 className="mt-5 text-4xl leading-tight font-bold sm:text-5xl">
            长隆 IP 角色
            <br />
            <span className="text-red">IP 美术资产设计</span> → 资产落地
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-ink/70">
            以「妹猪和朋友仔」「卡卡虎大冒险」两轨官方 IP 为对象：从原形象研究出发，
            读懂比例、剪影与性格符号，再经 AI 管线完成演绎优化，
            输出全身立绘与三视图 / 四视图设定板，覆盖 14 个角色。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#meizhu"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-teal"
            >
              查看角色画廊 ↓
            </a>
            <a
              href="#process"
              className="rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium transition hover:border-teal hover:text-teal"
            >
              了解IP美术资产优化流程
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <dt className="text-2xl font-bold text-teal">{s.n}</dt>
                <dd className="mt-0.5 text-xs text-ink/60">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative flex h-full flex-col lg:-mr-[168px] 2xl:-mr-[184px]">
          {/* 主视觉与左侧文案等高：按列高缩放，向右展开出血至浏览器右缘（无需滚动条）；
              负右边距恰好抵消 main/section 的右内边距，不会产生页面横向滚动 */}
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <img
              src="assets/meizhu/hero.webp"
              alt="妹猪 · 艺术优化设计四视图设定板"
              className="w-full lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
              decoding="async"
              draggable={false}
            />
          </div>
          <figcaption className="mt-3 shrink-0 text-xs text-ink/55">
            主视觉 · 妹猪（熊猫）艺术优化设计 · 四视图设定板（《妹猪和朋友仔》第一 IP 轨）
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
