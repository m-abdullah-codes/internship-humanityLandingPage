import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsapSetup'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'

const testimonials = [
  {
    image: '/images/testimonial-1.png',
    name: 'Belli Smith',
    role: 'Designer',
    quote:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    image: '/images/testimonial-2.png',
    name: 'James Wilson',
    role: 'Developer',
    quote:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    image: '/images/testimonial-1.png',
    name: 'Sarah Johnson',
    role: 'Volunteer',
    quote:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    image: '/images/testimonial-2.png',
    name: 'Michael Brown',
    role: 'Donor',
    quote:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
]

const stats = [
  { value: '200k', count: '200', suffix: 'k', label: 'Received Donations From Our People' },
  { value: '99K', count: '99', suffix: 'K', label: 'Fundrasing For Improvement' },
  { value: '150+', count: '150', suffix: '+', label: 'Fundraising For Leadership' },
  { value: '10.7k', count: '10.7', suffix: 'k', label: 'Money Donated This Month' },
]

const logos = [
  '/logos-and-icons/Testimonial-section-logo-01.svg',
  '/logos-and-icons/Testimonial-section-logo-02.svg',
  '/logos-and-icons/Testimonial-section-logo-03.svg',
  '/logos-and-icons/Testimonial-section-logo-04.svg',
  '/logos-and-icons/Testimonial-section-logo-05.svg',
]

function QuoteIcon() {
  return (
    <svg
      className="testimonial-card__quote-icon"
      width="48"
      height="40"
      viewBox="0 0 48 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 40V22.4C0 10.08 8.64 0 19.2 0V8C13.44 8 9.6 12.48 9.6 18.4H19.2V40H0ZM28.8 40V22.4C28.8 10.08 37.44 0 48 0V8C42.24 8 38.4 12.48 38.4 18.4H48V40H28.8Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Testimonials() {
  const cardsRef = useRef(null)
  const isMobile = useMediaQuery('(max-width: 640px)')
  const reducedMotion = useReducedMotion()
  const visibleCount = isMobile ? 1 : 2
  const [activeIndex, setActiveIndex] = useState(0)
  const maxIndex = Math.max(0, testimonials.length - visibleCount)

  useEffect(() => {
    setActiveIndex((index) => Math.min(index, maxIndex))
  }, [maxIndex])

  useGSAP(
    () => {
      if (reducedMotion) return

      gsap.fromTo(
        '.testimonial-card',
        { x: 40, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.55,
          stagger: 0.12,
          ease: 'power3.out',
        }
      )
    },
    { scope: cardsRef, dependencies: [activeIndex, reducedMotion], revertOnUpdate: true }
  )

  const prev = () => setActiveIndex((index) => Math.max(0, index - 1))
  const next = () => setActiveIndex((index) => Math.min(maxIndex, index + 1))

  const visible = testimonials.slice(activeIndex, activeIndex + visibleCount)

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <p className="section-label" data-reveal>Testimonial</p>
          <h2 className="section-title" data-reveal>What People Say About Us</h2>
        </div>

        <div className="testimonials__cards" ref={cardsRef}>
          {visible.map((item) => (
            <article key={`${item.name}-${activeIndex}`} className="testimonial-card">
              <img src={item.image} alt={item.name} className="testimonial-card__photo" />
              <div className="testimonial-card__content">
                <QuoteIcon />
                <div className="testimonial-card__meta">
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
                <p className="testimonial-card__quote">{item.quote}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials__nav">
          <button
            type="button"
            className="testimonials__nav-btn"
            onClick={prev}
            disabled={activeIndex === 0}
            aria-label="Previous testimonial"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span className="testimonials__nav-line" aria-hidden="true" />
          <button
            type="button"
            className="testimonials__nav-btn"
            onClick={next}
            disabled={activeIndex >= maxIndex}
            aria-label="Next testimonial"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="testimonials__stats" data-count-trigger data-reveal-stagger>
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item" data-reveal-child>
              <span className="stat-item__value" data-count={`${stat.count}${stat.suffix}`}>
                0{stat.suffix}
              </span>
              <span className="stat-item__label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="testimonials__logos" data-reveal-stagger>
          {logos.map((logo, i) => (
            <img key={i} src={logo} alt={`Partner ${i + 1}`} data-reveal-child />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
