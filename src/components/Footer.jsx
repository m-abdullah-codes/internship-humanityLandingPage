const getInvolvedLinks = [
  { label: 'About Us', href: '#', active: false },
  { label: 'Volunteer', href: '#', active: false },
  { label: 'Causes', href: '#', active: true },
  { label: 'Projects', href: '#', active: false },
  { label: 'Team', href: '#', active: false },
]

const utilityLinks = [
  'Style Guide',
  'Licences',
  'Password',
  '404 Page',
  'Changelog',
]

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#" className="footer__logo">
            <span className="footer__logo-mark" aria-hidden="true" />
            <span className="footer__logo-name">Humanity</span>
          </a>
          <p className="footer__description">
            Care about people to transforming their lives and exudes a positives Impressiono
            believe. fundraising NGO organizations.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </svg>
            </a>
            <a href="#" aria-label="Pinterest">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.3-.09-.79-.17-2.01.03-2.88.18-.78 1.16-4.97 1.16-4.97s-.3-.59-.3-1.47c0-1.37.8-2.4 1.79-2.4.84 0 1.25.63 1.25 1.39 0 .85-.54 2.12-.82 3.3-.23.99.5 1.79 1.48 1.79 1.77 0 3.14-1.87 3.14-4.57 0-2.39-1.72-4.06-4.18-4.06-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.74 2.28a.3.3 0 0 1 .07.28c-.08.33-.25 1.04-.28 1.18-.04.19-.16.23-.37.14-1.38-.64-2.24-2.66-2.24-4.29 0-3.5 2.54-6.72 7.33-6.72 3.85 0 6.84 2.74 6.84 6.4 0 3.82-2.41 6.9-5.76 6.9-1.13 0-2.19-.59-2.55-1.28l-.69 2.64c-.25.97-.93 2.18-1.39 2.92 1.05.32 2.16.5 3.31.5 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer__nav-box">
          <div className="footer__col">
            <h4>Get Involved</h4>
            <ul>
              {getInvolvedLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={link.active ? 'footer__link--active' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4>Utility</h4>
            <ul>
              {utilityLinks.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <ul className="footer__contact">
              <li>660 Broklyn Street, 88 New York.</li>
              <li>help Need@walfare.com</li>
              <li>222 888 0000</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>Copyright &copy; Walfare | - Powered by Webflow</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
