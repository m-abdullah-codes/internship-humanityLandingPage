function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery__grid">
        <div className="gallery__mission" data-gallery-cell>
          <p className="gallery__label">What we did</p>
          <h2>Featured Projects</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris.
          </p>
          <a href="#" className="btn btn-coral btn-sm btn-uppercase" data-magnetic>
            More Project
          </a>
        </div>

        <div className="gallery__img gallery__img--1" data-gallery-cell>
          <img src="/images/projects-4.png" alt="Children smiling together" />
        </div>
        <div className="gallery__img gallery__img--2" data-gallery-cell>
          <img src="/images/projects-3.png" alt="Young boy in school uniform" />
        </div>

        <div className="gallery__img gallery__img--3" data-gallery-cell>
          <img src="/images/our-causes-3.png" alt="Young girl portrait" />
        </div>
        <div className="gallery__img gallery__img--4" data-gallery-cell>
          <img src="/images/projects-1.png" alt="Girl clapping with joy" />
        </div>

        <div className="gallery__cta" data-gallery-cell>
          <div className="gallery__cta-tags">
            <span className="gallery__cta-tag">Education</span>
            <span className="gallery__cta-tag">Health</span>
          </div>
          <p>More than One Life Changed</p>
        </div>

        <div className="gallery__img gallery__img--5" data-gallery-cell>
          <img src="/images/projects-2.png" alt="Children giving thumbs up" />
        </div>
      </div>
    </section>
  )
}

export default Gallery
