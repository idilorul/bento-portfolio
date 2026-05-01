import HeroCard from './components/HeroCard'
import ProjectsCard from './components/ProjectsCard'
import SkillsCard from './components/SkillsCard'
import AboutCard from './components/AboutCard'
import ContactCard from './components/ContactCard'
import StatsCard from './components/StatsCard'
import './App.css'


function App() {
  return (
    <main className="portfolio-page">
      <section className="bento-grid">
        <HeroCard />
        <ProjectsCard />
        <SkillsCard />
        <StatsCard />
        <AboutCard />
        <ContactCard />
      </section>
    </main>
  )
}

export default App