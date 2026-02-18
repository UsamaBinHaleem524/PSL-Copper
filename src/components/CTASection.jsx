function CTASection() {
  return (
    <section id="contact" className="cta-section">
      <div className="cta-background-shapes"></div>
      <div className="container">
        <h2 className="cta-title">Get In Touch</h2>
        <p className="cta-subtitle">Ready to Experience Premium Quality Copper?</p>

        <div className="contact-cards">
          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>Call Us</h3>
            <a href="tel:+923366988520" className="contact-link">
              +92336 698 8520
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Visit Us</h3>
            <p className="contact-link">
              Lahore, Pakistan
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default CTASection
