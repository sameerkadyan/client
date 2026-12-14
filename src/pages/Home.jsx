
import { Link } from "react-router-dom";
import profileImage from "../assets/images/sameer-kadyan.png"
import "../styles/home.css";

const Home = () => {

    const skills = [
        "Python",
        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "SQL",
        "Pandas",
        "NumPy",
        "Excel",
        "Power BI",
        "Git & GitHub"
    ];

    const projects = [
        {
            number: "01",
            title: "Smart Study Portal",
            category: "Full Stack Development",
            description:
                "A learning management platform where students and teachers can interact through notes, assignments, quizzes and learning resources.",
            technologies: ["React", "Node.js", "Express", "MongoDB"],
            github: "https://github.com/",
        },
        {
            number: "02",
            title: "Authentication System",
            category: "Web Development",
            description:
                "A secure authentication application featuring user registration, login, OTP verification and protected dashboard functionality.",
            technologies: ["React", "Express", "MongoDB", "JWT"],
            github: "https://github.com/",
        },
        {
            number: "03",
            title: "Data Analysis",
            category: "Data Science",
            description:
                "Working with datasets to perform data cleaning, analysis and visualization to discover meaningful insights.",
            technologies: ["Python", "Pandas", "NumPy", "Matplotlib"],
            github: "https://github.com/",
        }
    ];

    return (
        <main className="home-page">

            {/* HERO SECTION */}

            <section className="hero-section" id="home">

                <div className="hero-container">

                    <div className="hero-content">

                        <span className="hero-badge">
                            <span className="status-dot"></span>
                            Meri uplabhdiya hai yaha
                        </span>

                        <h1>
                            Hi, I'm <span>Sameer.</span>
                            <br />
                            Building ideas into
                            <span className="gradient-text">
                                {" "}meaningful work.
                            </span>
                        </h1>

                        <p className="hero-description">
                            BCA Graduate, Developer and Aspiring
                            Data Scientist. I enjoy exploring
                            technology, solving problems and
                            continuously learning new things.
                        </p>

                        <div className="hero-actions">

                            <a href="#projects" className="hero-btn primary-btn">
                                Explore My Work <span>↗</span>
                            </a>

                            <a href="#contact" className="hero-btn secondary-btn">
                                Let's Connect
                            </a>

                        </div>

                        <div className="hero-socials">

                            <a href="https://github.com/" target="_blank" rel="noreferrer">
                                GitHub ↗
                            </a>

                            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                                LinkedIn ↗
                            </a>

                            <a href="mailto:gulshansameer51@gmail.com">
                                Email ↗
                            </a>

                        </div>

                    </div>

                    {/* PROFILE IMAGE */}

                    <div className="hero-visual">

                        <div className="visual-circle circle-one"></div>
                        <div className="visual-circle circle-two"></div>

                        <div className="profile-image">
                            <img
                                src={profileImage}
                                alt="Sameer - Personal Profile"
                            />
                        </div>

                        <div className="floating-card card-top">

                            <span className="floating-icon">✦</span>

                            <div>
                                <h4>Always Learning</h4>
                                <span>Growing every day</span>
                            </div>

                        </div>

                        <div className="floating-card card-bottom">

                            <span className="floating-icon">⌘</span>

                            <div>
                                <h4>Developer</h4>
                                <span>Building & Exploring</span>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* HIGHLIGHTS SECTION */}

            <section className="highlights-section">

                <div className="highlights-container">

                    <div className="highlight-item">
                        <h2>BCA</h2>
                        <p>Graduate</p>
                    </div>

                    <div className="highlight-item">
                        <h2>Web</h2>
                        <p>Development</p>
                    </div>

                    <div className="highlight-item">
                        <h2>Data</h2>
                        <p>Science Learning</p>
                    </div>

                    <div className="highlight-item">
                        <h2>∞</h2>
                        <p>Learning Mindset</p>
                    </div>

                </div>

            </section>

            {/* ABOUT SECTION */}

            <section className="about-section section-container" id="about">

                <div className="section-heading">

                    <span className="section-label">
                        GET TO KNOW ME
                    </span>

                    <h2>
                        About <span>Me.</span>
                    </h2>

                </div>

                <div className="about-container">

                    <div className="about-content">

                        <h3>
                            Curious mind.
                            <br />
                            Continuous learner.
                        </h3>

                        <p>
                            I'm Sameer, a BCA graduate with an interest
                            in technology, software development and
                            data science.
                        </p>

                        <p>
                            I enjoy learning how things work,
                            experimenting with new technologies
                            and turning ideas into practical projects.
                        </p>

                        <p>
                            My current focus is strengthening my
                            programming, analytical and problem-solving
                            skills while building projects that reflect
                            my learning journey.
                        </p>

                        <a href="#journey" className="text-link">
                            Explore my journey →
                        </a>

                    </div>

                    <div className="about-card">

                        <div className="about-card-icon">✧</div>

                        <h3>My Philosophy</h3>

                        <p>
                            "Progress is built through curiosity,
                            consistency and the courage to keep learning."
                        </p>

                    </div>

                </div>

            </section>

            {/* ACHIEVEMENTS SECTION */}

            <section className="achievements-section section-container" id="achievements">

                <div className="section-heading">

                    <span className="section-label">
                        MY MILESTONES
                    </span>

                    <h2>
                        My <span>Achievements.</span>
                    </h2>

                    <p>
                        A few milestones that represent my education
                        and continuous growth.
                    </p>

                </div>

                <div className="achievements-grid">

                    <div className="achievement-card">

                        <div className="achievement-icon">🎓</div>

                        <span>EDUCATION</span>

                        <h3>BCA Graduate</h3>

                        <p>
                            Successfully completed my Bachelor of
                            Computer Applications.
                        </p>

                    </div>

                    <div className="achievement-card">

                        <div className="achievement-icon">💻</div>

                        <span>DEVELOPMENT</span>

                        <h3>Practical Projects</h3>

                        <p>
                            Applying development concepts through
                            practical web application projects.
                        </p>

                    </div>

                    <div className="achievement-card">

                        <div className="achievement-icon">📊</div>

                        <span>LEARNING</span>

                        <h3>Data Science</h3>

                        <p>
                            Developing knowledge of Python,
                            data analysis, databases and visualization.
                        </p>

                    </div>

                </div>

            </section>

            {/* SKILLS SECTION */}

            <section className="skills-section section-container" id="skills">

                <div className="section-heading">

                    <span className="section-label">
                        MY TOOLKIT
                    </span>

                    <h2>
                        Skills & <span>Technologies.</span>
                    </h2>

                    <p>
                        Technologies I'm learning and using in my projects.
                    </p>

                </div>

                <div className="skills-grid">

                    {skills.map((skill, index) => (

                        <div className="skill-item" key={skill}>

                            <span className="skill-number">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <span>{skill}</span>

                            <span className="skill-arrow">↗</span>

                        </div>

                    ))}

                </div>

            </section>

            {/* PROJECTS SECTION */}

            <section className="projects-section section-container" id="projects">

                <div className="section-heading">

                    <span className="section-label">
                        SELECTED WORK
                    </span>

                    <h2>
                        Featured <span>Projects.</span>
                    </h2>

                    <p>
                        Some projects that demonstrate my practical
                        learning and technical interests.
                    </p>

                </div>

                <div className="projects-grid">

                    {projects.map((project) => (

                        <article className="project-card" key={project.number}>

                            <div className="project-header">

                                <span>/ {project.number}</span>

                                <span className="project-arrow">↗</span>

                            </div>

                            <span className="project-category">
                                {project.category}
                            </span>

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                            <div className="project-technologies">

                                {project.technologies.map((technology) => (
                                    <span key={technology}>
                                        {technology}
                                    </span>
                                ))}

                            </div>

                            <div className="project-links">

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    GitHub Repository ↗
                                </a>

                            </div>

                        </article>

                    ))}

                </div>

            </section>

            {/* JOURNEY SECTION */}

            <section className="journey-section section-container" id="journey">

                <div className="section-heading">

                    <span className="section-label">
                        MY PATH
                    </span>

                    <h2>
                        Learning <span>Journey.</span>
                    </h2>

                    <p>
                        Every step is a part of the journey.
                    </p>

                </div>

                <div className="timeline">

                    <div className="timeline-item">

                        <span className="timeline-dot"></span>

                        <span>EDUCATION</span>

                        <h3>Bachelor of Computer Applications</h3>

                        <p>
                            Completed BCA and developed a foundation
                            in computer applications and programming.
                        </p>

                    </div>

                    <div className="timeline-item">

                        <span className="timeline-dot"></span>

                        <span>DEVELOPMENT</span>

                        <h3>Web Development</h3>

                        <p>
                            Exploring frontend and backend development
                            with React, Node.js, Express and MongoDB.
                        </p>

                    </div>

                    <div className="timeline-item">

                        <span className="timeline-dot"></span>

                        <span>CURRENT FOCUS</span>

                        <h3>Data Science</h3>

                        <p>
                            Learning Python, NumPy, Pandas, SQL,
                            data analysis and visualization.
                        </p>

                    </div>

                    <div className="timeline-item">

                        <span className="timeline-dot"></span>

                        <span>FUTURE</span>

                        <h3>What's Next?</h3>

                        <p>
                            Working towards real-world projects,
                            professional growth and meaningful opportunities.
                        </p>

                    </div>

                </div>

            </section>

            {/* CONTACT SECTION */}

            <section className="contact-section section-container" id="contact">

                <div className="contact-box">

                    <span className="section-label">
                        HAVE AN IDEA?
                    </span>

                    <h2>
                        Let's create something
                        <br />
                        <span>meaningful together.</span>
                    </h2>

                    <p>
                        I'm open to connecting with people,
                        discussing ideas and exploring professional
                        opportunities.
                    </p>

                    <a
                        href="mailto:your-email@example.com"
                        className="hero-btn primary-btn"
                    >
                        Get In Touch ↗
                    </a>

                </div>

            </section>

            {/* FOOTER */}

            <footer className="home-footer">

                <div className="footer-content">

                    <Link to="/" className="footer-brand">
                        Sameer<span>.</span>
                    </Link>

                    <p>
                        Designed & built with curiosity by Sameer.
                        <br />
                        © {new Date().getFullYear()} All rights reserved.
                    </p>

                    <a href="#home" className="back-to-top">
                        Back to top ↑
                    </a>

                </div>

            </footer>

        </main>
    );
};

export default Home;
