const features = [
  {
    icon: '/logos-and-icons/medicine-help-icon.png',
    title: 'Medicine Help',
    description:
      'Centuries but also the leap into electronic typesetting, remaining specimen book.',
  },
  {
    icon: '/logos-and-icons/Water Delivery icon.png',
    title: 'Water Delivery',
    description:
      'Centuries but also the leap into electronic typesetting, remaining specimen book.',
  },
  {
    icon: '/logos-and-icons/We Care About icon.png',
    title: 'We Care About',
    description:
      'Centuries but also the leap into electronic typesetting, remaining specimen book.',
  },
  {
    icon: '/logos-and-icons/Food Delivery icon.png',
    title: 'Food Delivery',
    description:
      'Centuries but also the leap into electronic typesetting, remaining specimen book.',
  },
  {
    icon: '/logos-and-icons/Spread The World icon.png',
    title: 'Spread The World',
    description:
      'Centuries but also the leap into electronic typesetting, remaining specimen book.',
  },
  {
    icon: '/logos-and-icons/Learn Education icon.png',
    title: 'Learn Education',
    description:
      'Centuries but also the leap into electronic typesetting, remaining specimen book.',
  },
]

function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features__header">
          <p className="section-label" data-reveal>What we do</p>
          <h2 className="section-title" data-reveal>We do it for People in Need</h2>
        </div>
        <div className="features__grid" data-reveal-stagger>
          {features.map((feature) => (
            <div key={feature.title} className="feature-item" data-reveal-child>
              <div className="feature-item__icon">
                <img src={feature.icon} alt="" />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
