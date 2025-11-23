import Hero from '@/components/sections/home/Hero'
import Destinations from '@/components/sections/home/Destinations'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="destinations">
        <Destinations />
      </section>
    </>
  )
}