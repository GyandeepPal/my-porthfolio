function Contact() {
    return (
        <section className="contact" id="contact">
            <div className="section-heading">
                <span>GET IN TOUCH</span>
                <h2>Contact <span id="Me">Me</span></h2>
                <p>Let's connect and build something amazing together.</p>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <h3>Let's Talk </h3>
                    <p>
                        I'm open to internship opportunities, collaborations,
                        and connecting with fellow developers.
                    </p>

                    <div className="contact-item">

                        <div>
                            <h4>Email</h4>
                            <p>gyandeep577@gmail.com</p>
                        </div>
                    </div>

                    <div className="contact-item">

                        <div>
                            <h4>GitHub</h4>
                            <p>github.com/GyandeepPal</p>
                        </div>
                    </div>

                    <div className="contact-item">

                        <div>
                            <h4>LinkedIn</h4>
                            <p>linkedin.com/in/gyandeepal</p>
                        </div>
                    </div>
                </div>

                <div className="contact-message">
                    <h3>Have a project in mind?</h3>
                    <p>Feel free to reach out. I'd love to hear from you!</p>

                    <a
                        href="mailto:gyandeep577@gmail.com"
                        className="contact-btn"
                    >
                        Send Me an Email 
                    </a>

                    <a
                        href="https://www.linkedin.com/in/gyandeepal/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-btn"
                    >
                        LinkedIn 
                    </a>

                    <a
                        href="https://github.com/GyandeepPal"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-btn"
                    >
                        GitHub 
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Contact;
