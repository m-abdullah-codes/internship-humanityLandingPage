import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsapSetup'
import { useSlidesPerView } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'

const causes = [
  {
    image: '/images/our-causes-1.png',
    title: 'Big charity: build school for poor children',
    raised: '5M',
    goal: '$10M',
    percent: 85,
  },
  {
    image: '/images/our-causes-2.png',
    title: 'Big charity: build school for poor children',
    raised: '5M',
    goal: '$10M',
    percent: 75,
  },
  {
    image: '/images/our-causes-3.png',
    title: 'Big charity: build school for poor children',
    raised: '5M',
    goal: '$10M',
    percent: 50,
  },
  {
    image: '/images/our-causes-4.png',
    title: 'Big charity: build school for poor children',
    raised: '5M',
    goal: '$10M',
    percent: 65,
  },
]

function Causes() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const slidesPerView = useSlidesPerView()
  const reducedMotion = useReducedMotion()
  const maxIndex = Math.max(0, causes.length - slidesPerView)
  const slideOffset = (100 / causes.length) * activeIndex

  useEffect(() => {
    setActiveIndex((index) => Math.min(index, maxIndex))
  }, [maxIndex])

  useGSAP(
    () => {
      if (reducedMotion) return

      gsap.to('.causes__track', {
        x: () => `-${slideOffset}%`,
        duration: 0.65,
        ease: 'power3.inOut',
      })
    },
    { scope: sectionRef, dependencies: [slideOffset, reducedMotion], revertOnUpdate: true }
  )

  const prev = () => setActiveIndex((index) => Math.max(0, index - 1))
  const next = () => setActiveIndex((index) => Math.min(maxIndex, index + 1))

  return (
    <section className="causes" id="causes" ref={sectionRef}>
      <div className="container">
        <div className="causes__header">
          <div className="causes__header-text">
            <p className="section-label" data-reveal>Our Causes</p>
            <h2 className="section-title" data-reveal>
              You can help lots of people by donating little.
            </h2>
          </div>
          <a href="#" className="btn btn-coral btn-uppercase causes__more-btn" data-reveal data-magnetic>
            More Causes
          </a>
        </div>
        <div className="causes__slider">
          <div
            className="causes__track"
            style={{
              ...(reducedMotion ? { transform: `translateX(-${slideOffset}%)` } : {}),
              '--slides-per-view': slidesPerView,
              '--slide-count': causes.length,
            }}
          >
            {causes.map((cause) => (
              <article key={cause.image} className="cause-card" data-reveal>
                <div className="cause-card__inner">
                  <div className="cause-card__image">
                    <img src={cause.image} alt={cause.title} />
                    <span className="cause-card__percent">{cause.percent}%</span>
                  </div>
                  <div className="cause-card__body" data-progress-trigger>
                    <h3>{cause.title}</h3>
                    <div className="cause-card__progress">
                      <div
                        className="cause-card__progress-bar"
                        data-progress={cause.percent}
                      />
                    </div>
                    <div className="cause-card__amounts">
                      <span className="cause-card__raised">Raised - {cause.raised}</span>
                      <span className="cause-card__goal">Goal - {cause.goal}</span>
                    </div>
                    <a href="#" className="btn btn-dark btn-uppercase cause-card__btn" data-magnetic>
                      Donate
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="causes__nav">
          <button
            className="causes__arrow"
            onClick={prev}
            disabled={activeIndex === 0}
            aria-label="Previous"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            className="causes__arrow"
            onClick={next}
            disabled={activeIndex >= maxIndex}
            aria-label="Next"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Causes
