import HeroCard from './components/HeroCard'
import './App.css'


function App() {
  return (
    <main className="portfolio-page">
      <section className="bento-grid">
        <HeroCard />

        <article className="card projects-card">
          <p className="eyebrow">GitHub</p>
          <h2>Projects</h2>
        </article>

        <article className="card skills-card">
          <p className="eyebrow">Skills</p>
          <h2>HTML · CSS · JS · React · AI Tools</h2>
        </article>

        <article className="card stats-card">
          <p className="eyebrow">Stats</p>
          <h2>GitHub Stats</h2>
        </article>

        <article className="card about-card">
          <p className="eyebrow">About</p>
          <h2>About Me</h2>
        </article>

        <article className="card contact-card">
          <p className="eyebrow">Contact</p>
          <h2>Let's Talk</h2>
        </article>
      </section>
    </main>
  )
}

export default App