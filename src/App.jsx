import { useState } from 'react'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Courses from './components/Courses'
import WhyUs from './components/WhyUs'
import Results from './components/Results'
import Faculty from './components/Faculty'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState('')

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Courses onSelectCourse={setSelectedCourse} />
        <WhyUs />
        <Results />
        <Faculty />
        <Testimonials />
        <FAQ />
        <Contact selectedCourse={selectedCourse} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}
