export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-shape shape-top"></div>
      <div className="hero-shape shape-bottom"></div>

      <div className="container hero-content">
        <div className="hero-text">
          <p className="section-tag">SEO DIGITAL AGENCY</p>
          <div className="small-line"></div>

          <h1>
            Discover More <span>About Us</span>
          </h1>

          <p className="hero-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary">Discover More</button>
            <span className="or-text">or</span>
            <button className="btn btn-secondary">Contact Us</button>
          </div>
        </div>

        <div className="hero-image">
          <img src="/about-us-image.jpg" alt="About Us Illustration" />
        </div>
      </div>
    </section>
  );
}