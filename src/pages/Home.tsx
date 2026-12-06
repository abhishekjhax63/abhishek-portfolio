import { Hero } from '../components/sections/Hero'
import { Doors } from '../components/sections/Doors'
import { Projects } from '../components/sections/Projects'
import { About } from '../components/sections/About'
import { Skills } from '../components/sections/Skills'
import { Education } from '../components/sections/Education'
import { LinkedInShowcase } from '../components/sections/LinkedInShowcase'
import { GitHubShowcase } from '../components/sections/GitHubShowcase'
import { AbilityCard } from '../components/sections/AbilityCard'
import { Leadership } from '../components/sections/Leadership'
import { ValueSection } from '../components/sections/ValueSection'
import { Vision } from '../components/sections/Vision'
import { Journey } from '../components/sections/Journey'
import { Media } from '../components/sections/Media'
import { Contact } from '../components/sections/Contact'

export function Home({ introReady = true }: { introReady?: boolean }) {
  return (
    <>
      <Hero introReady={introReady} />
      <About />
      <Doors />
      <Projects />
      <Skills />
      <AbilityCard />
      <Education />
      <Leadership />
      <LinkedInShowcase />
      <GitHubShowcase />
      <ValueSection />
      <Vision />
      <Journey />
      <Media />
      <Contact />
    </>
  )
}
