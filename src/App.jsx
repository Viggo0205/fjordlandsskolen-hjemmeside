import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Schools from './components/Schools'
import About from './components/About'
import News from './components/News'
import Teaching from './components/Teaching'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SkibbyPage from './pages/SkibbyPage'
import DalbyPage from './pages/DalbyPage'
import SkuldelevPage from './pages/SkuldelevPage'
import './App.css'

function HomePage() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Schools />
        <About />
        <News />
        <Teaching />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/skibby" element={<SkibbyPage />} />
        <Route path="/dalby" element={<DalbyPage />} />
        <Route path="/skuldelev" element={<SkuldelevPage />} />
      </Routes>
    </HashRouter>
  )
}

export default App
