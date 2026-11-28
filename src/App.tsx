import { ToastProvider } from './components/Toast'
import { ScrollProgress } from './components/ScrollProgress'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Education } from './sections/Education'
import { Certifications } from './sections/Certifications'
import { Profiles } from './sections/Profiles'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <ToastProvider>
      <a href="#main" className="skip-link btn btn-primary btn-sm">
        Skip to main content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Profiles />
        <Contact />
      </main>
      <Footer />
    </ToastProvider>
  )
}
