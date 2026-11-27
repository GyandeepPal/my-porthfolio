
function About() {
  return (
    <section className="about" id="about">
      <div className="about-heading">
        <span>WHO I AM</span>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-card">
          <h3>My Introduction</h3>

          <p>
            I'm a Computer Science Engineering student passionate
            about web development and technology. I enjoy turning
            ideas into real-world web applications and continuously
            improving my coding skills.
          </p>

          <p>
            Currently, I'm learning Full Stack Development,
            practicing Java DSA, and preparing for internship
            and placement opportunities.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <h3>Education</h3>
            <p>B.Tech in Computer Science</p>
            <span>2024 – 2028</span>
          </div>

          <div className="detail-card">
            <h3>Focus</h3>
            <p>Full Stack Development</p>
            <span>React • Node • MongoDB</span>
          </div>

          <div className="detail-card">
            <h3>Goal</h3>
            <p>Software Developer</p>
            <span>Building & learning every day</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
