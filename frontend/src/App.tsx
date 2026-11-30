import Nav from './components/Nav'
import Hero from './components/Hero'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Overview from './components/Overview'
import MeizhuTeaser from './components/MeizhuTeaser'
import Contact from './components/Contact'

export default function App() {
  return (
    // 图片版权保护：全站禁用右键菜单（配合 CSS 的禁选中/禁拖拽/禁长按）
    <div
      className="min-h-screen"
      onContextMenu={(e) => e.preventDefault()}
    >
      <Nav />
      <main>
        <Hero />
        <Process />
        <Gallery />
        <Overview />
        <MeizhuTeaser />
        <Contact />
      </main>
    </div>
  )
}
