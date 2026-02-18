function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title animate-fade-in">
          PSL Copper Original
          <span className="highlight"> 1KG Plate</span>
        </h1>
        <p className="hero-subtitle animate-fade-in-delay">
          99.9% Pure Premium-Grade Copper
        </p>
        <div className="hero-features animate-slide-up">
          <div className="hero-feature">
            <span className="feature-icon">⚡</span>
            <span>Maximum Conductivity</span>
          </div>
          <div className="hero-feature">
            <span className="feature-icon">💎</span>
            <span>Premium Quality</span>
          </div>
          <div className="hero-feature">
            <span className="feature-icon">🏆</span>
            <span>Industrial Grade</span>
          </div>
        </div>
        <button className="cta-button animate-bounce">
          Get Yours Today
        </button>
      </div>
      <div className="hero-bg-animation"></div>
    </section>
  )
}

export default Hero
