const sidePosts = [
  {
    date: '18',
    month: 'June',
    organizer: 'Nattasha',
    title: 'Healthy Food for Growing',
    description:
      'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.',
  },
  {
    date: '21',
    month: 'August',
    organizer: 'Michel Sudan',
    title: 'Cloth Comming',
    description:
      'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.',
  },
  {
    date: '14',
    month: 'July',
    organizer: 'Jogn Doue',
    title: 'Teachers Presentation',
    description:
      'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.',
  },
]

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  )
}

function News() {
  return (
    <section className="news" id="news">
      <div className="container">
        <div className="news__header">
          <div className="news__header-text">
            <p className="section-label" data-reveal>Our Events</p>
            <h2 className="section-title" data-reveal>
              Join Upcoming Events Replays &amp; Webinars
            </h2>
          </div>
          <a href="#" className="btn btn-coral btn-uppercase news__more-btn" data-reveal data-magnetic>
            More Events
          </a>
        </div>
        <div className="news__grid">
          <article className="news-featured" data-reveal>
            <div className="news-featured__image">
              <img src="/images/events.png" alt="Education for poor children event" />
              <div className="news-featured__date">
                <span className="news-featured__date-day">18</span>
                <span className="news-featured__date-month">June</span>
              </div>
            </div>
            <div className="news-featured__body">
              <div className="news-featured__meta">
                <p className="news-featured__organizer">
                  Organized By : <strong>Nattasha</strong>
                </p>
                <p className="news-featured__time">
                  <ClockIcon />
                  10:00 AM - 18:00 PM, EVERYDAY
                </p>
              </div>
              <h3>Education for Poor Children</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo
                ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis
                parturient montes, nascetur ridiculus mus.
              </p>
              <div className="news-featured__location">
                <LocationIcon />
                <span>DARK SPURT, SAN FRANCISCO, CA 94528</span>
              </div>
            </div>
          </article>
          <div className="news-list" data-reveal-stagger>
            {sidePosts.map((post) => (
              <article key={post.title} className="news-item" data-reveal-child>
                <div className="news-item__date">
                  <span className="news-item__date-day">{post.date}</span>
                  <span className="news-item__date-month">{post.month}</span>
                </div>
                <div className="news-item__body">
                  <p className="news-item__organizer">
                    Organized By :{' '}
                    <span className="news-item__organizer-name">{post.organizer}</span>
                  </p>
                  <h4>{post.title}</h4>
                  <p className="news-item__desc">{post.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default News
