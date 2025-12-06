
import './App.css'
import About from './pages/About'
import CancerCardsSection from './pages/CancerCardSection'
import Contact from './pages/Contact'
import ExtraSection from './pages/ExtraSection'
import Footer from './pages/Footer'
import Hero from './pages/Hero'
import Navbar from './pages/Navber'
import Quotes from './pages/Quotes'

function App() {
  

  return (
    <>
    <Navbar/>
      <Hero/>
      <About/>
      <Quotes/>
      <ExtraSection/>
      <CancerCardsSection/>
      <Contact/>
      <Footer/>

    </>
  )
}

export default App
