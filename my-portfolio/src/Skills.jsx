function Skills() {
  const skills = [
    { name: "HTML5", level: "Advanced", icon: "🌐" },
    { name: "CSS3", level: "Intermediate", icon: "🎨" },
    { name: "JavaScript", level: "Intermediate", icon: "⚡" },
    { name: "React.js", level: "Learning", icon: "⚛️" },
    { name: "Node.js", level: "Learning", icon: "🟢" },
    { name: "Express.js", level: "Learning", icon: "🚀" },
    { name: "MongoDB", level: "Learning", icon: "🍃" },
    { name: "Java", level: "DSA Practice", icon: "☕" },
  ];

  return (
    <section className="skills" id="skills">
      <div className="section-heading">
        <span>MY TECH STACK</span>
        <h2>
          My <span id="Skill">Skills</span>
        </h2>
        <p>Technologies I use and am currently learning.</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;