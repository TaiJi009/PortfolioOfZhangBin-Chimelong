import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Overview from './components/Overview'
import MeizhuTeaser from './components/MeizhuTeaser'
import Contact from './components/Contact'

type Route = 'home' | 'overview'

function readRoute(): Route {
  return window.location.hash.startsWith('#/overview') ? 'overview' : 'home'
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
        // 主页锚点：若当前在子页，先切回主页再滚动
        setRoute('home')
        window.setTimeout(() => {
          document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' })
        }, 60)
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
      {route === 'overview' ? (
        <main>
          <Overview />
          <Contact />
        </main>
      ) : (
        <main>
          <Hero />
          <Process />
          <Gallery />
          <MeizhuTeaser />
          <Contact />
        </main>
      )}
    </div>
  )
}
