import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Contact } from './sections/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer
        style={{
          borderTop: '1px solid var(--color-border)',
          padding: '2rem 0',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>
            &copy; {new Date().getFullYear()} Dante Deluca &mdash; Built with React &amp; Vite
          </p>
        </div>
      </footer>
    </>
  )
}
