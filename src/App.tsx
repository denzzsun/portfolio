import { useState } from 'react'
import { Menu } from './components/menu'
import { Sky } from './components/sky'
import { About } from './components/sections/about'
import { Brands } from './components/sections/brands'
import { Contact } from './components/sections/contact'
import { Hero } from './components/sections/hero'
import { Kiehls } from './components/sections/kiehls'
import { Services } from './components/sections/services'
import { Strategy } from './components/sections/strategy'
import {
  BeautySection,
  ContentSection,
  FashionSection,
  TravelSection,
} from './components/sections/video-showcase'

export default function App() {
  const [topic, setTopic] = useState('Content Creation')

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3"
      >
        Skip to content
      </a>
      <Sky />
      <Menu />
      <main>
        <Hero />
        <About />
        <Services onTopic={setTopic} />
        <Brands />
        <Kiehls />
        <ContentSection />
        <TravelSection />
        <BeautySection />
        <FashionSection />
        <Strategy />
        <Contact topic={topic} setTopic={setTopic} />
      </main>
      <footer className="relative bg-ink/99 px-4 py-6 text-center text-[16px] text-white">
        Denessa Sun, Kuala Lumpur
      </footer>
    </>
  )
}
