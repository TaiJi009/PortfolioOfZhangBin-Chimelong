const links = [
  { href: '#process', label: 'IP美术资产优化流程' },
  { href: '#gallery', label: '角色画廊' },
  { href: '#/overview', label: '资产总览' },
  { href: '#meizhu', label: '妹猪系列' },
  { href: '#contact', label: '联系' },
]

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="text-sm font-bold tracking-wide">
          张滨 <span className="font-normal text-ink/50">· 长隆 IP 美术资产优化</span>
        </a>
        <div className="hidden items-center gap-6 text-sm text-ink/70 sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-teal">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-paper sm:hidden"
        >
          联系
        </a>
      </nav>
    </header>
  )
}
