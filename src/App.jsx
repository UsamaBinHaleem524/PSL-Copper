import './App.css'
import {
  Navbar,
  Hero,
  VideoSection,
  Specifications,
  CTASection,
  Footer
} from './components'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <VideoSection />
      <Specifications />
      <CTASection />
      <Footer />
    </div>
  )
}

export default App
