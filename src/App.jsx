import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Causes from './components/Causes'
import Volunteer from './components/Volunteer'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Team from './components/Team'
import News from './components/News'
import DualCTA from './components/DualCTA'
import Footer from './components/Footer'
import SiteAnimations from './components/SiteAnimations'
import PageLoader from './components/PageLoader'
import './App.css'
import './animations.css'

function App() {
  return (
    <PageLoader>
    <SiteAnimations>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <About />
        <Causes />
        <Volunteer />
        <Features />
        <Gallery />
        <Testimonials />
        <Team />
        <News />
        <DualCTA />
      </main>
      <Footer />
    </SiteAnimations>
    </PageLoader>
  )
}

export default App
