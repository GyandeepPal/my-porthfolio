function Education() {
  return (
    <section className="education" id="education">
      <div className="section-heading">
        <span>MY BACKGROUND</span>
        <h2>Education & <span id="Certifications">Certifications</span></h2>
        <p>My academic background and learning achievements.</p>
      </div>

      <div className="education-grid">
        {/* Education Card */}
        <div className="education-card">
          <div className="edu-icon"></div>
          <span className="edu-label">EDUCATION</span>

          <h3>Bachelor of Technology</h3>
          <p>Computer Science & Engineering</p>

          <div className="edu-info">
            <span>2024 – 2028</span>
            <span>Undergraduate</span>
          </div>
        </div>

        {/* Certification Card */}
        <div className="education-card">
          <div className="edu-icon"></div>
          <span className="edu-label">CERTIFICATIONS</span>

          <h3>Generative AI Literacy</h3>
          <p>AI fundamentals and Generative AI concepts</p>

          <div className="edu-info">
            <span>AI & Technology</span>
            <span>Certificate</span>
          </div>
        </div>

        {/* Learning Card */}
        <div className="education-card">
          <div className="edu-icon"></div>
          <span className="edu-label">CURRENTLY LEARNING</span>

          <h3>Full Stack Development</h3>
          <p>React, Node.js, Express & MongoDB</p>

          <div className="edu-info">
            <span>MERN Stack</span>
            <span>Ongoing</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;