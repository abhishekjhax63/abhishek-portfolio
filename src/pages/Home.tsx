import { Hero } from '../components/sections/Hero'
import { Doors } from '../components/sections/Doors'
import { Projects } from '../components/sections/Projects'
import { AbilityCard } from '../components/sections/AbilityCard'
import { Leadership } from '../components/sections/Leadership'
import { ValueSection } from '../components/sections/ValueSection'
import { Journey } from '../components/sections/Journey'
import { Media } from '../components/sections/Media'
import { Contact } from '../components/sections/Contact'

export function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <Projects />
      <AbilityCard />
      <Leadership />
      <ValueSection />
      <Journey />
      <Media />
      <Contact />
    </>
  )
}
