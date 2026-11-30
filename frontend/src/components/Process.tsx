const steps = [
  {
    n: '01',
    title: '源形象研究',
    body: '拆解官方立绘与剧照：比例、剪影、配色、性格符号——明确「不能丢的辨识度」与「可以资产优化的空间」。',
  },
  {
    n: '02',
    title: '演绎优化',
    body: 'Q 版比例重构 + 记忆点植入（配饰 / 花色 / 道具叙事），与官方形象拉开可辨识差异，避免沦为质感重绘。',
  },
  {
    n: '03',
    title: 'AI 生成与筛选',
    body: '多模型 AIGC 管线批量出图，按剪影、比例、色彩三关筛选，淘汰复刻与崩坏版本，保留过程稿。',
  },
  {
    n: '04',
    title: '资产化输出',
    body: '全身立绘 + 三视图 / 四视图设定板（含背面视图、表情参考、线稿与拓扑），对齐动画资产交付标准。',
  },
]

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-y border-line bg-card/60 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">资产优化流程</h2>
        <p className="mt-2 text-sm text-ink/60">原形象 → 演绎 → 生成 → 资产，每一步都可回溯。</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-line bg-paper p-5 transition hover:border-teal/50 hover:shadow-sm"
            >
              <span className="text-sm font-bold text-teal">{s.n}</span>
              <h3 className="mt-2 font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
