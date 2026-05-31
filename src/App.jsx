import Loader from './components/Loader'
import StatusBar from './components/StatusBar'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import BackToTop from './components/BackToTop'
import SystemLog from './components/SystemLog'
import ScrollProgress from './components/ScrollProgress'

import Hero from './sections/Hero'
import About from './sections/About'
import Research from './sections/Research'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Contact from './sections/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen scanlines animate-flicker">
      {/* Fixed grid backdrop */}
      <div aria-hidden className="fixed inset-0 -z-10 dot-bg opacity-40" />

      {/* Moving horizontal scan beam */}
      <div className="scan-beam" />

      <Loader />
      <Cursor />
      <StatusBar />
      <Navbar />
      <ScrollProgress />
      <SystemLog />

      <main>
        <Hero />
        <About />
        <Research />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>

      <BackToTop />
    </div>
  )
}
