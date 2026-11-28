function DSA() {
  const topics = [
    "Java Basics",
    "Loops & Patterns",
    "Arrays",
    "Searching",
   "Sorting",
    "Bubble Sort",
   "Array Manipulation",
  ];

  return (
    <section className="dsa" id="dsa">
      <div className="section-heading">
        <span >PROBLEM SOLVING</span>
        <h2>My <span id="Journey">DSA Journey</span></h2>
        <p>Building logical thinking through Java and daily practice.</p>
      </div>

      <div className="dsa-card">
        <div className="dsa-left">
          <div className="dsa-icon"></div>
          <h3>Data Structures & Algorithms</h3>
          <p>
            Currently practicing DSA using Java. Learning to solve
            problems step by step, understand logic, and improve
            problem-solving skills.
          </p>
          <span className="dsa-badge">Currently Learning</span>
        </div>

        <div className="dsa-right">
          <h3>Topics I've Practiced</h3>

          <div className="topics-list">
            {topics.map((topic) => (
              <div className="topic-item" key={topic}>
                <span>✓</span>
                {topic}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DSA;