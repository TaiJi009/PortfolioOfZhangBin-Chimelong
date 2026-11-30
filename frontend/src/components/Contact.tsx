const channels = [
  { label: '微信', value: 'wx_0419991949', href: null },
  { label: '电话', value: '19865437274', href: 'tel:19865437274' },
  { label: '邮箱', value: 'zbyingwusuozhu04@126.com', href: 'mailto:zbyingwusuozhu04@126.com' },
  {
    label: '个人主页',
    value: 'taiji009.github.io/PortfolioOfZhangBin',
    href: 'https://taiji009.github.io/PortfolioOfZhangBin/',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">联系我</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/60">
          张滨 · 广州番禺 · 正在寻找 AI 美术师 / AIGC 资产设计方向的机会，
          欢迎交流角色资产管线、风格探索与一致性方案。
        </p>
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
          {channels.map((ch) => (
            <div
              key={ch.label}
              className="rounded-2xl border border-line bg-card px-5 py-3 text-left"
            >
              <div className="text-xs text-ink/50">{ch.label}</div>
              {ch.href ? (
                <a
                  href={ch.href}
                  target={ch.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="mt-0.5 block text-sm font-medium text-teal hover:underline"
                >
                  {ch.value}
                </a>
              ) : (
                <div className="mt-0.5 text-sm font-medium">{ch.value}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <footer className="mt-16 border-t border-line pt-6 pb-8">
        <p className="mx-auto max-w-6xl px-4 text-center text-xs leading-relaxed text-ink/45 sm:px-6">
          © 2026 张滨 · 本作品集仅用于求职投递
          <br />
          长隆、卡卡虎大冒险、妹猪和朋友仔及相关角色形象版权归长隆集团所有，资产优化为学习研究用途
        </p>
      </footer>
    </section>
  )
}
