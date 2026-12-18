import React from 'react';

export default function App() {
  const skills = [
    { category: 'Frontend Development', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'] },
    { category: 'Backend Development', items: ['Python', 'Node.js', 'Express.js', 'PHP', 'Laravel'] },
    { category: 'Database', items: ['MongoDB', 'MySQL'] },
    { category: 'UI/UX Design', items: ['UI Design', 'UX Design', 'Figma', 'Responsive Design'] },
    { category: 'Machine Learning', items: ['Machine Learning', 'Scikit-learn', 'Data Analysis', 'Python ML'] },
    { category: 'Artificial Intelligence', items: ['Artificial Intelligence', 'AI Fundamentals', 'Intelligent Systems'] },
    { category: 'Tools & Technologies', items: ['Git & GitHub', 'REST API', 'VS Code'] }
  ];

  const projects = [
    {
      title: 'Inventory Management System',
      description: 'A system for tracking stock levels, adding and updating products, managing suppliers, and monitoring inventory records.',
      tech: 'JavaScript  • MySQL ',
      icon: '📦'
    },
    {
      title: 'Synergy Solution',
      description: 'A university platform that helps students report lost and found materials, search for items and access student guidance services.',
      tech: 'React.js • JavaScript • CSS',
      icon: '🎓'
    },
    {
      title: 'Disease Prediction System',
      description: 'A machine learning project that analyzes symptoms and predicts possible diseases using Python and machine learning techniques.',
      tech: 'Python • Machine Learning • Scikit-learn',
      icon: '🤖'
    }
  ];

  const socials = [
    { name: 'GitHub', url: 'https://github.com/efratamelku93-web', icon: '💻' },
    { name: 'Instagram', url: 'https://instagram.com/efratamelku', icon: '📸' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@efre5061', icon: '🎵' },
    { name: 'YouTube', url: 'https://youtube.com/@Efre-v5e', icon: '▶️' },
    { name: 'Telegram', url: 'https://t.me/Efaui1212', icon: '✈️' }
  ];

  const css = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      scroll-behavior: smooth;
    }

    :root {
      --purple: #a855f7;
      --purple-light: #c084fc;
      --purple-dark: #7e22ce;
    }

    body {
      font-family: 'Segoe UI', Arial, sans-serif;
    }

    .app {
      min-height: 100vh;
      background: #160d26;
      color: #ffffff;
      transition: 0.3s ease;
      overflow-x: hidden;
    }

    .container {
      width: 90%;
      max-width: 1150px;
      margin: auto;
    }

    nav {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(22, 13, 38, 0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid #38264f;
    }

    .nav-content {
      min-height: 75px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .logo {
      font-size: 27px;
      font-weight: 800;
      color: var(--purple-light);
      text-decoration: none;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 24px;
      flex-wrap: wrap;
    }

    .nav-links a {
      text-decoration: none;
      color: inherit;
      font-size: 14px;
      font-weight: 600;
      transition: 0.3s;
    }

    .nav-links a:hover {
      color: var(--purple-light);
    }

    section {
      padding: 85px 0;
      scroll-margin-top: 75px;
    }

    .hero {
      min-height: 85vh;
      display: flex;
      align-items: center;
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      align-items: center;
      gap: 50px;
    }

    .small-title {
      color: var(--purple-light);
      font-weight: 700;
      letter-spacing: 3px;
      margin-bottom: 18px;
    }

    h1 {
      font-size: clamp(38px, 6vw, 65px);
      line-height: 1.15;
      margin-bottom: 20px;
    }

    .purple {
      color: var(--purple-light);
    }

    .hero p, .section-description {
      color: #c9bfd5;
      line-height: 1.8;
      font-size: 16px;
    }

    .hero-buttons {
      display: flex;
      gap: 15px;
      margin-top: 30px;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-block;
      text-decoration: none;
      padding: 13px 25px;
      border-radius: 8px;
      font-weight: 700;
      transition: 0.3s;
      cursor: pointer;
    }

    .btn-primary {
      background: var(--purple);
      color: white;
    }

    .btn-primary:hover {
      background: var(--purple-dark);
      transform: translateY(-3px);
    }

    .btn-outline {
      border: 1px solid var(--purple);
      color: var(--purple-light);
    }

    .btn-outline:hover {
      background: var(--purple);
      color: white;
    }

    .profile-circle {
      width: 280px;
      height: 280px;
      margin: auto;
      border-radius: 50%;
      border: 5px solid var(--purple);
      box-shadow: 0 0 45px rgba(168, 85, 247, 0.35);
      overflow: hidden;
      background: #28183c;
    }

    .profile-circle img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }

    .section-title {
      text-align: center;
      font-size: 35px;
      margin-bottom: 15px;
    }

    .section-description {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 45px;
    }

    .about-card {
      background: #211532;
      border: 1px solid #3b2852;
      border-radius: 15px;
      padding: 35px;
      line-height: 1.9;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    }

    .about-card p {
      color: #d1c5df;
      margin-bottom: 15px;
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
    }

    .skill-card {
      padding: 25px;
      border-radius: 12px;
      background: #211532;
      border: 1px solid #3b2852;
      transition: 0.3s;
    }

    .skill-card:hover, .project-card:hover {
      transform: translateY(-7px);
      border-color: var(--purple);
    }

    .skill-card h3 {
      color: var(--purple-light);
      margin-bottom: 18px;
      font-size: 18px;
    }

    .skill-list {
      display: flex;
      flex-wrap: wrap;
      gap: 9px;
    }

    .skill-item {
      background: #38234f;
      color: #e9d5ff;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 13px;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
      gap: 22px;
    }

    .project-card {
      background: #211532;
      border: 1px solid #3b2852;
      border-radius: 14px;
      padding: 28px;
      transition: 0.3s;
    }

    .project-icon {
      font-size: 40px;
      margin-bottom: 18px;
    }

    .project-card h3 {
      color: var(--purple-light);
      margin-bottom: 15px;
    }

    .project-card p {
      color: #c9bfd5;
      line-height: 1.7;
      margin-bottom: 18px;
    }

    .tech {
      color: var(--purple-light);
      font-size: 13px;
      font-weight: 600;
    }

    .cv-card {
      max-width: 650px;
      margin: auto;
      text-align: center;
      background: #211532;
      border: 1px solid #3b2852;
      border-radius: 15px;
      padding: 40px;
    }

    .cv-icon {
      font-size: 55px;
      margin-bottom: 20px;
    }

    .cv-card p {
      color: #c9bfd5;
      margin: 15px 0 25px;
      line-height: 1.7;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
    }

    .contact-card {
      background: #211532;
      border: 1px solid #3b2852;
      border-radius: 13px;
      padding: 25px;
    }

    .contact-card h3 {
      color: var(--purple-light);
      margin-bottom: 20px;
    }

    .contact-item {
      margin: 17px 0;
      line-height: 1.7;
      overflow-wrap: anywhere;
    }

    .contact-item a {
      color: var(--purple-light);
      text-decoration: none;
    }

    .social-links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 20px;
    }

    .social-links a {
      background: #38234f;
      color: #ffffff;
      padding: 10px 14px;
      border-radius: 7px;
      text-decoration: none;
      transition: 0.3s;
    }

    .social-links a:hover {
      background: var(--purple);
      color: white;
    }

    footer {
      text-align: center;
      padding: 25px;
      border-top: 1px solid #38264f;
      color: #b9a9c9;
    }

    @media (max-width: 800px) {
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-buttons {
        justify-content: center;
      }

      .profile-circle {
        width: 230px;
        height: 230px;
      }

      .nav-content {
        padding: 15px 0;
        flex-direction: column;
      }

      .nav-links {
        justify-content: center;
        gap: 15px;
      }
    }

    @media (max-width: 600px) {
      section {
        padding: 60px 0;
      }

      .contact-grid {
        grid-template-columns: 1fr;
      }

      .section-title {
        font-size: 29px;
      }

      .about-card, .cv-card {
        padding: 22px;
      }
    }
  `;

  return (
    <div className="app">
      <style>{css}</style>

      {/* NAVBAR */}
      <nav>
        <div className="container nav-content">
          <a href="#home" className="logo">efrata Melku</a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#cv">CV</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HOME SECTION */}
      <section className="hero" id="home">
        <div className="container hero-content">

          <div>
            <div className="small-title">
              WELCOME TO MY PORTFOLIO
            </div>

            <h1>
              Hi, I'm <span className="purple">Efrata Melku</span>
            </h1>

            <h2 className="purple" style={{ marginBottom: 18 }}>
              Software Engineering Student & Developer
            </h2>

            <p>
              I am a passionate Software Engineering student who loves
              creating modern, responsive and user-friendly applications.
              I am interested in Web Development, UI/UX Design,
              Machine Learning and Artificial Intelligence.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore My Work
              </a>

              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>
          </div>

          {/* PROFILE PHOTO */}
          <div className="profile-circle">
            <img
              src="/portifolo.jpg"
              alt="Efrata Melku"
            />
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about">
        <div className="container">
          <h2 className="section-title">
            About <span className="purple">Me</span>
          </h2>

          <p className="section-description">
            A little introduction about myself, my education and my passion.
          </p>

          <div className="about-card">
            <p>
              Hello! My name is <strong className="purple">Efrata Melku</strong>.
              I am a Software Engineering student at Mekdela Amba University.
            </p>

            <p>
              I have an interest in developing modern web applications
              and creating attractive, responsive and user-friendly
              interfaces. I enjoy learning new technologies and using
              them to solve real-world problems.
            </p>

            <p>
              My areas of interest include Frontend Development,
              Backend Development, UI/UX Design, Machine Learning
              and Artificial Intelligence.
            </p>

            <p>
              My goal is to continue improving my programming,
              problem-solving and design skills while building
              useful technology projects.
            </p>
          </div>
        </div>
      </section>

      {/* MY SKILLS */}
      <section id="skills">
        <div className="container">
          <h2 className="section-title">
            My <span className="purple">Skills</span>
          </h2>

          <p className="section-description">
            Technologies and areas I am learning and working with.
          </p>

          <div className="skills-grid">
            {skills.map((group, index) => (
              <div className="skill-card" key={index}>
                <h3>{group.category}</h3>

                <div className="skill-list">
                  {group.items.map((skill) => (
                    <span className="skill-item" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MY PROJECTS */}
      <section id="projects">
        <div className="container">
          <h2 className="section-title">
            My <span className="purple">Projects</span>
          </h2>

          <p className="section-description">
            Some of the projects I have worked on.
          </p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div className="project-card" key={index}>
                <div className="project-icon">
                  {project.icon}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech">
                  {project.tech}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MY CV */}
      <section id="cv">
        <div className="container">
          <h2 className="section-title">
            My <span className="purple">CV</span>
          </h2>

          <p className="section-description">
            Curriculum vitae overview.
          </p>

          <div className="cv-card">
            <div className="cv-icon">📄</div>

            <h3>My Curriculum Vitae</h3>

            <p>
              Learn more about my education, technical skills,
              projects and experience.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="container">
          <h2 className="section-title">
            Contact <span className="purple">Me</span>
          </h2>

          <p className="section-description">
            Feel free to contact me for collaboration, projects or opportunities.
          </p>

          <div className="contact-grid">

            <div className="contact-card">
              <h3>Get In Touch</h3>

              <div className="contact-item">
                📧 <strong>Email:</strong>
                <br />
                <a href="mailto:efratamelku93@gmail.com">
                  efratamelku93@gmail.com
                </a>
              </div>

              <div className="contact-item">
                📞 <strong>Phone:</strong>
                <br />
                <a href="tel:0900434480">0900434480</a>
              </div>

              <div className="contact-item">
                📍 <strong>Location:</strong>
                <br />
                Ethiopia
              </div>

              <a
                href="mailto:efratamelku93@gmail.com"
                className="btn btn-primary"
              >
                Send Me an Email
              </a>

              <div style={{ marginTop: 15 }}>
                <a href="tel:0900434480" className="btn btn-outline">
                  Call Me
                </a>
              </div>
            </div>

            <div className="contact-card">
              <h3>Connect With Me</h3>

              <p
                className="section-description"
                style={{ textAlign: 'left', margin: 0 }}
              >
                Follow me on my social media platforms.
              </p>

              <div className="social-links">
                {socials.map((social) => (
                  <a
                    href={social.url}
                    key={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.icon} {social.name}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>
          © {new Date().getFullYear()} Efrata Melku. All Rights Reserved.
        </p>

        <p style={{ marginTop: 8 }}>
          Designed with 💜 by Efrata Melku
        </p>
      </footer>

    </div>
  );
}