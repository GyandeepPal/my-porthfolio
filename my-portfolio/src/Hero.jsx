
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-badge">👋 Hello, I'm</span>

        <h1>
          Gyan Deep <span>Pal</span>
        </h1>

        <h2>Full Stack Developer | B.Tech CSE Student</h2>

        <p>
          I love building web applications, solving problems and
          learning new technologies. Currently exploring the MERN
          stack and preparing for placements.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me ↓
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/GyandeepPal"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/gyandeepal/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="glow"></div>

        <div className="profile-circle">
          <img src="/profile.png" alt="Gyan Deep Pal" />
          <p>Developer</p>
        </div>

        <div className="floating-code">&lt;/&gt;</div>
      </div>
    </section>
  );
}

export default Hero;
