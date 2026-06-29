import { gsap, ScrollTrigger } from '../lib/gsapSetup'

const REVEAL_FROM = { y: 56, autoAlpha: 0 }
const REVEAL_TO = { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }

export function initScrollReveals(scope, reducedMotion) {
  if (reducedMotion) {
    gsap.set('[data-reveal], [data-reveal-child]', { autoAlpha: 1, y: 0, scale: 1 })
    return
  }

  gsap.set('[data-reveal], [data-reveal-child]', REVEAL_FROM)

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (elements) => {
      gsap.fromTo(elements, REVEAL_FROM, {
        ...REVEAL_TO,
        stagger: 0.12,
        overwrite: 'auto',
      })
    },
  })

  const staggerGroups = scope?.querySelectorAll('[data-reveal-stagger]') ?? []
  staggerGroups.forEach((group) => {
    const children = group.querySelectorAll('[data-reveal-child]')
    if (!children.length) return

    gsap.set(children, REVEAL_FROM)

    ScrollTrigger.create({
      trigger: group,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(children, {
          ...REVEAL_TO,
          stagger: 0.1,
          overwrite: 'auto',
        })
      },
    })
  })
}

export function initProgressBars(scope, reducedMotion) {
  const bars = scope?.querySelectorAll('[data-progress]') ?? []
  bars.forEach((bar) => {
    const target = Number(bar.dataset.progress) || 0
    if (reducedMotion) {
      gsap.set(bar, { scaleX: target / 100 })
      return
    }

    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' })

    ScrollTrigger.create({
      trigger: bar.closest('[data-progress-trigger]') || bar,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(bar, {
          scaleX: target / 100,
          duration: 1.4,
          ease: 'power2.out',
        })
      },
    })
  })
}

export function initParallaxImages(scope, reducedMotion) {
  if (reducedMotion) return

  const images = scope?.querySelectorAll('[data-parallax]') ?? []
  images.forEach((img) => {
    const amount = Number(img.dataset.parallax) || 40
    gsap.to(img, {
      y: amount,
      ease: 'none',
      scrollTrigger: {
        trigger: img.closest('section') || img,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  })
}

export function initGalleryCells(scope, reducedMotion) {
  const cells = scope?.querySelectorAll('[data-gallery-cell]') ?? []
  if (!cells.length) return

  if (reducedMotion) {
    gsap.set(cells, { autoAlpha: 1, scale: 1 })
    return
  }

  gsap.set(cells, { autoAlpha: 0, scale: 0.92 })

  ScrollTrigger.batch(cells, {
    start: 'top 92%',
    once: true,
    onEnter: (elements) => {
      gsap.to(elements, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        overwrite: 'auto',
      })
    },
  })
}

export function initStatCounters(scope, reducedMotion) {
  const counters = scope?.querySelectorAll('[data-count]') ?? []
  counters.forEach((el) => {
    const raw = el.dataset.count || '0'
    const suffix = raw.replace(/[\d.]/g, '')
    const target = parseFloat(raw.replace(/[^\d.]/g, '')) || 0
    const hasDecimal = raw.includes('.')

    if (reducedMotion) {
      el.textContent = raw
      return
    }

    const counter = { value: 0 }
    ScrollTrigger.create({
      trigger: el.closest('[data-count-trigger]') || el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          value: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            const formatted = hasDecimal
              ? counter.value.toFixed(1)
              : Math.round(counter.value).toString()
            el.textContent = `${formatted}${suffix}`
          },
        })
      },
    })
  })
}

export function initMagneticButtons(scope, reducedMotion) {
  if (reducedMotion) return () => {}

  const buttons = scope?.querySelectorAll('[data-magnetic]') ?? []
  const cleanups = []

  buttons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' })
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' })

    const onMove = (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      xTo(x * 0.25)
      yTo(y * 0.25)
    }

    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    btn.addEventListener('mousemove', onMove)
    btn.addEventListener('mouseleave', onLeave)
    cleanups.push(() => {
      btn.removeEventListener('mousemove', onMove)
      btn.removeEventListener('mouseleave', onLeave)
    })
  })

  return () => cleanups.forEach((fn) => fn())
}
