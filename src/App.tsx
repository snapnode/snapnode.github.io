import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import FeaturedWork from './components/sections/FeaturedWork'
import WhySnapNode from './components/sections/WhySnapNode'
import Process from './components/sections/Process'
import TechStack from './components/sections/TechStack'
import Founders from './components/sections/Founders'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <FeaturedWork />
        <WhySnapNode />
        <Process />
        <TechStack />
        <Founders />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
