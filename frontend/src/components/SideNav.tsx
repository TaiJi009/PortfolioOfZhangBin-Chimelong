import { useEffect, useState } from 'react'

export interface SideNavItem {
  href: string
  label: string
}

/**
 * 页面左侧固定导航栏：点击跳转到对应区块，
 * IntersectionObserver 高亮当前所在区块。
 */
export default function SideNav({ items }: { items: SideNavItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.href ?? '')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive('#' + e.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    for (const i of items) {
      const el = document.querySelector(i.href)
      if (el) obs.observe(el)
    }
    return () => obs.disconnect()
  }, [items])

  return (
    <nav
      aria-label="页面区块导航"
      className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1.5 lg:flex"
    >
      {items.map((i) => {
        const isActive = active === i.href
        return (
          <a
            key={i.href}
            href={i.href}
            className={`group flex items-center gap-2 py-1 transition ${
              isActive ? 'text-teal' : 'text-ink/35 hover:text-ink/70'
            }`}
          >
            <span
              className={`h-1.5 rounded-full transition-all ${
                isActive ? 'w-5 bg-teal' : 'w-1.5 bg-ink/30 group-hover:bg-ink/60'
              }`}
            />
            <span className="text-xs font-medium">{i.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
