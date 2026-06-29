import { useRef } from 'react'
import { useGSAP, ScrollTrigger } from '../lib/gsapSetup'
import { usePageReady } from '../hooks/usePageReady'
import { useReducedMotion } from '../hooks/useReducedMotion'
import {
  initScrollReveals,
  initProgressBars,
  initParallaxImages,
  initGalleryCells,
  initStatCounters,
  initMagneticButtons,
} from '../animations/siteAnimations'

function SiteAnimations({ children }) {
  const rootRef = useRef(null)
  const isPageReady = usePageReady()
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      const scope = rootRef.current
      if (!scope || !isPageReady) return

      initScrollReveals(scope, reducedMotion)
      initProgressBars(scope, reducedMotion)
      initParallaxImages(scope, reducedMotion)
      initGalleryCells(scope, reducedMotion)
      initStatCounters(scope, reducedMotion)

      const cleanupMagnetic = initMagneticButtons(scope, reducedMotion)

      const onLoad = () => ScrollTrigger.refresh()
      window.addEventListener('load', onLoad)

      return () => {
        window.removeEventListener('load', onLoad)
        cleanupMagnetic?.()
      }
    },
    { scope: rootRef, dependencies: [reducedMotion, isPageReady], revertOnUpdate: true }
  )

  return <div ref={rootRef}>{children}</div>
}

export default SiteAnimations
