import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsapSetup'
import { usePageReady } from '../hooks/usePageReady'
import { useReducedMotion } from '../hooks/useReducedMotion'

const HERO_TITLE = 'Being Life Saver For Someone'

function Hero() {
  const containerRef = useRef(null)
  const isPageReady = usePageReady()
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (!isPageReady) return

      if (reducedMotion) {
        gsap.set('.hero__content > *', { autoAlpha: 1, y: 0 })
        gsap.set('.hero__title-word > span', { y: 0 })
        gsap.set('.hero__buttons .btn', { autoAlpha: 1, y: 0, scale: 1 })
        gsap.set('.hero-card', { autoAlpha: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero__bg img', {
        scale: 1.14,
        duration: 2.2,
        ease: 'power2.out',
      })
        .from(
          '.hero__overlay',
          { autoAlpha: 0, duration: 1 },
          '-=1.6'
        )
        .from(
          '.hero__label',
          { x: -40, autoAlpha: 0, duration: 0.8 },
          '-=1.2'
        )
        .from(
          '.hero__title-word > span',
          {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.07,
            ease: 'power4.out',
          },
          '-=0.5'
        )
        .from(
          '.hero__divider-dot',
          { scale: 0, duration: 0.5, ease: 'back.out(2)' },
          '-=0.4'
        )
        .from(
          '.hero__divider-line',
          { scaleX: 0, transformOrigin: 'left center', duration: 0.7 },
          '-=0.35'
        )
        .from(
          '.hero__badge',
          { x: 20, autoAlpha: 0, duration: 0.6 },
          '-=0.45'
        )
        .fromTo(
          '.hero__buttons .btn',
          { y: 28, autoAlpha: 0, scale: 0.92 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'back.out(1.6)',
          },
          '-=0.3'
        )
        .from(
          '.hero-card',
          {
            y: 80,
            autoAlpha: 0,
            duration: 0.95,
            stagger: 0.14,
            ease: 'power3.out',
          },
          '-=0.5'
        )

      gsap.to('.hero__bg img', {
        y: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    {
      scope: containerRef,
      dependencies: [reducedMotion, isPageReady],
      revertOnUpdate: false,
    }
  )

  const titleWords = HERO_TITLE.split(' ')

  return (
    <div className="hero-group" ref={containerRef}>
      <section className="hero">
        <div className="hero__bg">
          <img src="/images/hero.jpg" alt="Smiling children" />
          <div className="hero__overlay" />
        </div>
        <div className="container hero__content">
          <p className="hero__label">Need Help...</p>
          <h1 className="hero__title">
            {titleWords.map((word) => (
              <span key={word} className="hero__title-word">
                <span>{word}</span>{' '}
              </span>
            ))}
          </h1>
          <div className="hero__divider">
            <span className="hero__divider-dot" aria-hidden="true" />
            <span className="hero__divider-line" aria-hidden="true" />
            <span className="hero__badge">Below Poverty Line</span>
          </div>
          <div className="hero__buttons">
            <a href="#" className="btn btn-coral btn-uppercase" data-magnetic>
              Donate
            </a>
            <a href="#" className="btn btn-white btn-uppercase" data-magnetic>
              Discover
            </a>
          </div>
        </div>
      </section>

      <div className="hero-feature-bar">
        <div className="container">
          <div className="hero-feature-bar__grid">
            <div className="hero-card hero-card--teal">
              <h3>Education</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore.
              </p>
              <a href="#" className="btn btn-white btn-sm btn-uppercase">Discover</a>
            </div>
            <div className="hero-card hero-card--dark">
              <h3>Become a Volunteer</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore.
              </p>
              <a href="#" className="hero-card__link">Join Organization</a>
            </div>
            <div className="hero-card hero-card--image">
              <img
                src="/images/top-section-video-thumbnail-bg.png"
                alt="Children learning"
              />
              <div className="hero-card__image-overlay" aria-hidden="true" />
              <button className="hero-card__play" aria-label="Play video">
                <svg width="20" height="24" viewBox="0 0 20 24" fill="white">
                  <path d="M0 0v24l20-12L0 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
