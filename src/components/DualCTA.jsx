function DualCTA() {
  return (
    <section className="dual-cta">
      <div className="dual-cta__newsletter" data-reveal>
        <div className="dual-cta__inner">
          <p className="dual-cta__label">Subscribe</p>
          <h2 className="dual-cta__title">Newsletter</h2>
          <p className="dual-cta__text">
            Sign up for our monthly newsletter to get the latest news, volunteer opportunities,
          </p>
          <form className="dual-cta__form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter Your Email Address" />
            <button type="submit" className="dual-cta__btn" data-magnetic>Send</button>
          </form>
        </div>
      </div>
      <div className="dual-cta__blog" data-reveal>
        <div className="dual-cta__blog-bg">
          <img src="/images/how-we-help-bg.png" alt="" data-parallax="35" />
          <div className="dual-cta__blog-overlay" />
        </div>
        <div className="dual-cta__inner">
          <p className="dual-cta__label dual-cta__label--dark">Recent Blog</p>
          <h2 className="dual-cta__title dual-cta__title--dark">
            Take Look At Recent Blog Posts
          </h2>
          <a href="#news" className="dual-cta__btn" data-magnetic>See Our Blogs</a>
        </div>
      </div>
    </section>
  )
}

export default DualCTA
