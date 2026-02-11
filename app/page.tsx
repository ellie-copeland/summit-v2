import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import WhoItsFor from './components/WhoItsFor'
import WhatYoullLearn from './components/WhatYoullLearn'
import Experience from './components/Experience'
import Speakers from './components/Speakers'
import Schedule from './components/Schedule'
import Giveaways from './components/Giveaways'
import Tickets from './components/Tickets'
import RegistrationForm from './components/RegistrationForm'
import FinalCTA from './components/FinalCTA'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <WhoItsFor />
        <WhatYoullLearn />
        <Experience />
        <Speakers />
        <Schedule />
        <Giveaways />
        <Tickets />
        <RegistrationForm />
        <FinalCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
