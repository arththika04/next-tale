export default function About() {
  return (
    <section className="about-section">
      <div className="container about-content">
        <div className="about-image">
          <img src="/video-thumb.jpg" alt="Video Thumbnail" />
          <div className="play-button">▶</div>
        </div>

        <div className="about-text">
          <h2>
            Detailed Information On What We Do
            <br />
            & Who We Are
          </h2>

          <div className="about-line"></div>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers
            eiusmod tempor incididunt ut labore et dolore dolor.
          </p>

          <div className="skill">
            <div className="skill-header">
              <span>SEO Marketing</span>
              <span>90%</span>
            </div>
            <div className="progress-bar">
              <div className="progress fill-90"></div>
            </div>
          </div>

          <div className="skill">
            <div className="skill-header">
              <span>Digital Marketing</span>
              <span>80%</span>
            </div>
            <div className="progress-bar">
              <div className="progress fill-80"></div>
            </div>
          </div>

          <div className="skill">
            <div className="skill-header">
              <span>Social Media Management</span>
              <span>95%</span>
            </div>
            <div className="progress-bar">
              <div className="progress fill-95"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}