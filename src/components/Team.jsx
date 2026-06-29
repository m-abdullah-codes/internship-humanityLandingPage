const socialLinks = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  },
  {
    label: 'Pinterest',
    href: '#',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.33-.09-.79-.17-2.01.03-2.87l1.22-5.18s-.31-.62-.31-1.53c0-1.43 0.83-2.5 1.86-2.5.88 0 1.3.66 1.3 1.45 0 .88-.56 2.2-.85 3.42-.24 1.02.51 1.85 1.52 1.85 1.82 0 3.22-1.92 3.22-4.69 0-2.45-1.76-4.16-4.27-4.16-2.91 0-4.62 2.18-4.62 4.43 0 .88.34 1.82.76 2.33.08.1.09.19.07.29l-.29 1.18c-.05.2-.16.24-.37.15-1.38-.64-2.24-2.66-2.24-4.28 0-3.49 2.53-6.7 7.3-6.7 3.83 0 6.81 2.73 6.81 6.38 0 3.81-2.4 6.88-5.74 6.88-1.12 0-2.17-.58-2.53-1.27l-.69 2.63c-.25.96-.93 2.16-1.39 2.89 1.05.32 2.16.5 3.31.5 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
      </svg>
    ),
  },
]

const members = [
  {
    image: '/images/volunteer-1.png',
    name: 'Martin Luther',
  },
  {
    image: '/images/volunteer-2.png',
    name: 'Keira Knightley',
  },
  {
    image: '/images/volunteer-3.png',
    name: 'Jack Sparrow',
  },
]

function Team() {
  return (
    <section className="team" id="team">
      <div className="container">
        <div className="team__header">
          <p className="section-label team__label" data-reveal>Team</p>
          <h2 className="section-title team__title" data-reveal>Meet Our Volunteers</h2>
        </div>
        <div className="team__grid" data-reveal-stagger>
          {members.map((member) => (
            <article key={member.name} className="team-card" data-reveal-child>
              <img src={member.image} alt={member.name} />
              <div className="team-card__info">
                <h3>{member.name}</h3>
                <div className="team-card__social">
                  {socialLinks.map((link) => (
                    <a key={link.label} href={link.href} aria-label={link.label}>
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
          <article className="team-card team-card--cta" data-reveal-child>
            <div className="team-card__cta-icon" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 64 64" fill="none" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M32 10c-1.5 0-3 1.2-3 3v1.5M29 14.5h6" />
                <path d="M20 22c-3 0-5 2.5-5 5.5V48c0 2 1.5 3.5 3.5 3.5h23c2 0 3.5-1.5 3.5-3.5V27.5c0-3-2-5.5-5-5.5" />
                <path d="M16 28c-2.5 0-4 1.5-4 4v6h6" />
                <path d="M48 28c2.5 0 4 1.5 4 4v6h-6" />
                <path d="M32 30c-2.5 0-4.5 2-4.5 4.5 0 3.5 4.5 6.5 4.5 6.5s4.5-3 4.5-6.5C36.5 32 34.5 30 32 30z" />
              </svg>
            </div>
            <h3>Become a Volunteer</h3>
            <p>Centuries but also the leap electtypesetting, remaining</p>
            <a href="#" className="btn btn-dark btn-uppercase team-card__btn" data-magnetic>
              Join Us Today
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Team
