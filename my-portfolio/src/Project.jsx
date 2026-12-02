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
            description: "A weather application that fetches weather data using an API.",
            tech: "React, API, CSS",
            icon: "🌦️",
            github: "https://github.com/GyandeepPal/Weather-App-cpy",
            demo: "https://gyanweather.netlify.app/?utm_source=chatgpt.com",
        },
        {
            title: "E-Commerce UI",
            description: "A responsive e-commerce interface inspired by modern online stores.",
            tech: "React, CSS",
            icon: "🛒",
            github: "https://github.com/GyandeepPal/E-commers",
            demo: "https://e-commers-ten-sandy.vercel.app/?utm_source=chatgpt.com",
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

                        <a href="#" className="project-link">
                            View Project 
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;