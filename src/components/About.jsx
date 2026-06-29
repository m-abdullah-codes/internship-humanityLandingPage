const featureColumns = [
  ['Food Donation', 'Dress Donation', 'Education Donation'],
  ['Money Donation', 'Water Supplay', 'Toys Donation'],
]

function About() {
  return (
    <section className="about" id="about">
      <div className="container about__inner">
        <div className="about__left">
          <p className="section-label" data-reveal>About Us</p>
          <h2 className="section-title" data-reveal>Help People, Our Main Goals</h2>
          <p className="about__text" data-reveal>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="about__text" data-reveal>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
            fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
            qui officia deserunt mollit anim id est laborum.
          </p>
          <a href="#" className="btn btn-coral btn-uppercase" data-reveal data-magnetic>
            More About
          </a>
        </div>
        <div className="about__right" data-reveal>
          <ul className="about__features" data-reveal-stagger>
            {featureColumns.map((column) => (
              <li key={column[0]} className="about__features-col">
                <ul>
                  {column.map((item) => (
                    <li key={item} data-reveal-child>
                      <span className="about__check">
                        <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                          <path
                            d="M1 5.5L4 8.5L11 1.5"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="about__donation" data-progress-trigger>
            <h3 className="about__donation-title">Total Donation</h3>
            <div className="about__progress">
              <div className="about__progress-bar" data-progress="50" />
            </div>
            <div className="about__donation-stats">
              <span>Collection - <strong>$5M</strong></span>
              <span>Goal - <strong>$10M</strong></span>
            </div>
            <a href="#" className="btn btn-white btn-uppercase about__donate-btn" data-magnetic>
              Donat Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
