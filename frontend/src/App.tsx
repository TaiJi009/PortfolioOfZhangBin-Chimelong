import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Overview from './components/Overview'
import MeizhuTeaser from './components/MeizhuTeaser'
import Resume from './components/Resume'
import Contact from './components/Contact'
import SideNav from './components/SideNav'
import type { SideNavItem } from './components/SideNav'

type Route = 'home' | 'overview' | 'resume'

const homeNav: SideNavItem[] = [
  { href: '#top', label: '首页' },
  { href: '#process', label: '优化流程' },
  { href: '#meizhu', label: '妹猪系列' },
  { href: '#gallery', label: '角色画廊' },
  { href: '#contact', label: '联系' },
]

const overviewNav: SideNavItem[] = [
  { href: '#ov-meizhu', label: '妹猪和朋友仔' },
  { href: '#ov-kaka', label: '卡卡虎大冒险' },
  { href: '#contact', label: '联系' },
]

function readRoute(): Route {
  const h = window.location.hash
  if (h.startsWith('#/resume')) return 'resume'
  if (h.startsWith('#/overview')) return 'overview'
  return 'home'
}

/** 极简 hash 路由：#/overview 为独立页面；#锚点 回主页并滚动 */
function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash
      if (h.startsWith('#/')) {
        setRoute(readRoute())
        window.scrollTo({ top: 0 })
      } else if (h) {
        // 锚点跳转：当前页已有该元素就原地定位（总览页锚点不切回主页）；没有则切回主页再定位。
        // 用瞬时定位 + 两次校正：长页面图片异步加载会引起布局位移，平滑滚动会追着移动目标跑偏。
        const jumpTo = (el: Element, retries: number) => {
          el.scrollIntoView({ behavior: 'auto', block: 'start' })
          if (retries > 0)
            window.setTimeout(() => {
              if (Math.abs(el.getBoundingClientRect().top) > 80) jumpTo(el, retries - 1)
            }, 400)
        }
        const tryScroll = (attempt: number) => {
          const el = document.querySelector(h)
          if (el) {
            jumpTo(el, 2)
            return
          }
          if (attempt <= 0) {
            setRoute('home')
            window.setTimeout(() => tryScroll(1), 80)
          }
        }
        tryScroll(0)
      } else {
        setRoute('home')
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return route
}

export default function App() {
  const route = useHashRoute()

  return (
    // 图片版权保护：全站禁用右键菜单（配合 CSS 的禁选中/禁拖拽/禁长按）
    <div className="min-h-screen" onContextMenu={(e) => e.preventDefault()}>
      <Nav />
      {route !== 'resume' && <SideNav items={route === 'overview' ? overviewNav : homeNav} />}
      {route === 'resume' ? (
        <main>
          <Resume />
        </main>
      ) : route === 'overview' ? (
        <main className="lg:px-36 2xl:px-40">
          <Overview />
          <Contact />
        </main>
      ) : (
        <main className="lg:px-36 2xl:px-40">
          <Hero />
          <Process />
          <MeizhuTeaser />
          <Gallery />
          <Contact />
        </main>
      )}
    </div>
  )
}
