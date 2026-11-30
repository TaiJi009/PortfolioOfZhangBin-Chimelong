export default function MeizhuTeaser() {
  return (
    <section id="meizhu" className="scroll-mt-20 border-y border-line bg-card/60 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-amber-soft px-3 py-1 text-xs font-medium text-amber">
            第二 IP 轨 · 制作中
          </span>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">妹猪和朋友仔 · 毛发化资产优化</h2>
          <p className="mt-4 leading-relaxed text-ink/70">
            基于官方 AI 短片《妹猪和朋友仔》的 9 个角色，进行毛发质感与「动物城」倾向的优化探索：
            原片形象与毛发化资产优化两版三视图已完成初版（18 张），
            真演绎版造型、背面视图与一致性攻关正在推进，完成后在本页上线。
          </p>
          <ul className="mt-5 space-y-1.5 text-sm text-ink/60">
            <li>· 妹猪（熊猫顶流）· 小叶子（考拉）· 威风（大象）等 9 角色</li>
            <li>· 从动物习性推导动作与喜剧点（对标《疯狂动物城》表演感）</li>
            <li>· 一致性攻关过程留档中，将随方法论页一并发布</li>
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
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-ink/55">
            官方 AI 短片《妹猪和朋友仔》群像帧 · 演绎优化制作中
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
