import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsapSetup'
import { useReducedMotion } from '../hooks/useReducedMotion'

function Volunteer() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion) return

      gsap.from('.volunteer__form-wrap', {
        x: 60,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.volunteer__inner',
          start: 'top 75%',
          once: true,
        },
      })

      gsap.from('.volunteer__form input, .volunteer__form textarea', {
        y: 24,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.volunteer__form',
          start: 'top 85%',
          once: true,
        },
      })

      gsap.from('.volunteer__image img', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: '.volunteer__image',
          start: 'top 80%',
          once: true,
        },
      })
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  )

  return (
    <section className="volunteer" id="volunteer" ref={sectionRef}>
      <div className="volunteer__bg">
        <img src="/images/how-we-help-bg.png" alt="" data-parallax="50" />
        <div className="volunteer__overlay" />
      </div>
      <div className="container volunteer__inner">
        <div className="volunteer__left">
          <p className="section-label volunteer__label" data-reveal>How We Help</p>
          <h2 className="volunteer__title" data-reveal>
            Join The Community To Give Education For Children
          </h2>
          <p className="volunteer__text" data-reveal>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <div className="volunteer__image">
            <img src="/images/how-we-help.png" alt="Children in classroom" />
          </div>
          <a href="#" className="btn btn-coral btn-uppercase volunteer__donate-btn" data-reveal data-magnetic>
            Donate Now
          </a>
        </div>
        <div className="volunteer__form-wrap">
          <h3>Become A Volunteer</h3>
          <form className="volunteer__form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Full Name*" />
            <input type="email" placeholder="Email Address*" />
            <input type="tel" placeholder="Phone Number*" />
            <textarea placeholder="Message*" rows={5} />
            <button type="submit" className="btn btn-white btn-uppercase" data-magnetic>
              Submit Now
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Volunteer
