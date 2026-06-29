import { useEffect, useState } from 'react'
import { SITE_ASSETS } from '../lib/siteAssets'
import { useReducedMotion } from './useReducedMotion'

function preloadImage(src) {
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = resolve
    image.onerror = resolve
    image.src = src
  })
}

function waitForDomImages() {
  const images = Array.from(document.querySelectorAll('img'))

  return Promise.all(
    images.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalHeight !== 0) {
            resolve()
            return
          }

          img.addEventListener('load', resolve, { once: true })
          img.addEventListener('error', resolve, { once: true })
        })
    )
  )
}

function waitForWindowLoad() {
  if (document.readyState === 'complete') {
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    window.addEventListener('load', resolve, { once: true })
  })
}

export function usePageLoader() {
  const reducedMotion = useReducedMotion()
  const [isReady, setIsReady] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    let cancelled = false
    let exitTimer

    async function loadAssets() {
      await Promise.all([
        document.fonts.ready,
        Promise.all(SITE_ASSETS.map(preloadImage)),
        waitForWindowLoad(),
      ])

      await waitForDomImages()
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

      if (cancelled) return

      if (reducedMotion) {
        setIsReady(true)
        return
      }

      setIsExiting(true)
      exitTimer = window.setTimeout(() => {
        if (!cancelled) setIsReady(true)
      }, 650)
    }

    loadAssets()

    return () => {
      cancelled = true
      window.clearTimeout(exitTimer)
    }
  }, [reducedMotion])

  return { isReady, isExiting, showLoader: !isReady }
}
