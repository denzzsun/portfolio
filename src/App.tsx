import { useState } from 'react'
import { Birds } from './components/birds'
import { Menu } from './components/menu'
import { Sky } from './components/sky'
import { useReveal } from './lib/use-reveal'
import { About } from './components/sections/about'
import { Brands } from './components/sections/brands'
import { Contact } from './components/sections/contact'
import { Hero } from './components/sections/hero'
import { Kiehls } from './components/sections/kiehls'
import { Strategy } from './components/sections/strategy'
import { Toolkit } from './components/sections/toolkit'
import { VideoWorld } from './components/sections/video-world'
import { Separator } from './components/ui/separator'

export default function App() {
  const [topic, setTopic] = useState('Content Creation')
  useReveal()

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3"
      >
        Skip to content
      </a>
      <Sky />
      <Birds />
      <Menu />
      <main>
        <Hero />
        <Separator className="mx-4 h-px bg-ink/15 md:mx-10 lg:mx-auto lg:max-w-[1240px]" />
        <About onTopic={setTopic} />
        <Separator className="mx-4 h-px bg-ink/15 md:mx-10 lg:mx-auto lg:max-w-[1240px]" />
        <Brands />
        <Separator className="mx-4 h-px bg-ink/15 md:mx-10 lg:mx-auto lg:max-w-[1240px]" />
        <Kiehls />
        <Separator className="mx-4 h-px bg-ink/15 md:mx-10 lg:mx-auto lg:max-w-[1240px]" />
        <Strategy />
        <Separator className="mx-4 h-px bg-ink/15 md:mx-10 lg:mx-auto lg:max-w-[1240px]" />
        <VideoWorld />
        <Separator className="mx-4 h-px bg-ink/15 md:mx-10 lg:mx-auto lg:max-w-[1240px]" />
        <Toolkit />
        <Separator className="mx-4 h-px bg-ink/15 md:mx-10 lg:mx-auto lg:max-w-[1240px]" />
        <Contact topic={topic} setTopic={setTopic} />
      </main>
    </>
  )
}
