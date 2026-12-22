import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const targetTop = (el: HTMLElement) => {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  return el.getBoundingClientRect().top + window.scrollY - Math.max(margin, 80)
}

const jump = (top: number) => {
  const html = document.documentElement
  const prev = html.style.scrollBehavior
  html.style.scrollBehavior = 'auto'
  window.scrollTo(0, top)
  html.style.scrollBehavior = prev
}

/** Page changes start at the top; #hash links scroll to their section once it has rendered. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const firstLoad = useRef(true)
  const lastPath = useRef(pathname)

  useEffect(() => {
    const initial = firstLoad.current
    const samePage = lastPath.current === pathname
    firstLoad.current = false
    lastPath.current = pathname
    if (!hash) {
      if (!samePage) jump(0)
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    const timers: ReturnType<typeof setTimeout>[] = []
    let tries = 0
    const smooth = samePage && !initial
    const tick = () => {
      const el = document.getElementById(id)
      if (!el) {
        if (tries++ < 25) timers.push(setTimeout(tick, 60))
        return
      }
      if (smooth) window.scrollTo({ top: targetTop(el), behavior: 'smooth' })
      else jump(targetTop(el))
      timers.push(setTimeout(() => {
        const t = targetTop(el)
        if (Math.abs(window.scrollY - t) > 24) jump(t)
      }, smooth ? 1000 : 350))
    }
    timers.push(setTimeout(tick, 30))
    const cancel = () => timers.forEach(clearTimeout)
    window.addEventListener('wheel', cancel, { passive: true, once: true })
    window.addEventListener('touchstart', cancel, { passive: true, once: true })
    return () => {
      cancel()
      window.removeEventListener('wheel', cancel)
      window.removeEventListener('touchstart', cancel)
    }
  }, [pathname, hash])

  return null
}
