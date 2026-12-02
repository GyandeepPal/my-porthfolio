
function Projects() {
    const projects = [
        {
            title: "Todo App",
            description: "A task management app to add, delete and manage daily tasks.",
            tech: "HTML, CSS, JavaScript",
            icon: "📝",
            github: "YOUR_TODO_REPO_LINK",
            demo: "",
        },
        {
            title: "Weather App",
            description: "A weather application that fetches real-time weather data using an API.",
            tech: "React, API, CSS",
            icon: "🌦️",
            github: "https://github.com/GyandeepPal/Weather-App-cpy",
            demo: "https://gyanweather.netlify.app/",
        },
        {
            title: "E-Commerce Website",
            description: "A responsive e-commerce web application featuring a modern shopping interface and user-friendly design.",
            tech: "React, CSS",
            icon: "🛒",
            github: "https://github.com/GyandeepPal/E-commers",
            demo: "https://e-commers-ten-sandy.vercel.app/",
        },
    ];

    return (
        <section className="projects" id="projects">
            <div className="section-heading">
                <span>MY WORK</span>
                <h2>Featured <span id="Projects">Projects</span></h2>
                <p>Some projects I have built while learning development.</p>
            </div>

            <div className="projects-grid">
                {projects.map((project) => (
                    <div className="project-card" key={project.title}>
                        <div className="project-icon">{project.icon}</div>

                        <h3>{project.title}</h3>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <p className="project-tech">{project.tech}</p>

                        <div className="project-links">
                            {project.github !== "YOUR_TODO_REPO_LINK" && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link"
                                >
                                    GitHub
                                </a>
                            )}

                            {project.demo && (
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link"
                                >
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;
