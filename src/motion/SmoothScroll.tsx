import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMotion } from '../design/store'

gsap.registerPlugin(ScrollTrigger)
let instance: Lenis | null = null
export const scrollToTop = () => (instance ? instance.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0))

/** Lenis smooth scrolling, driven by GSAP's ticker (one rAF loop) and synced to ScrollTrigger.
 *  Only on Full motion; native scrolling otherwise. */
export function SmoothScroll() {
  const { level } = useMotion()
  useEffect(() => {
    if (level !== 'full') return
    const lenis = new Lenis({ autoRaf: false, lerp: 0.11, wheelMultiplier: 0.95 })
    instance = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); instance = null }
  }, [level])
  return null
}
