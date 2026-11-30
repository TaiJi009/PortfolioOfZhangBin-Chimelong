import Nav from './components/Nav'
import Hero from './components/Hero'
import Process from './components/Process'
import Gallery from './components/Gallery'
import MeizhuTeaser from './components/MeizhuTeaser'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Process />
        <Gallery />
        <MeizhuTeaser />
        <Contact />
      </main>
    </div>
  )
}
