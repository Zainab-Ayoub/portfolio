import './App.css';

function App() {
  const profile = {
    name: 'Zainab Ayoub Zafar',
    role: 'Full-Stack Web Developer & Data Science Enthusiast',
    summary:
      'Aspiring developer with a strong foundation in JavaScript, Python, and modern frameworks. Passionate about building scalable web apps and data-driven solutions.',
    location: 'Punjab, Pakistan',
    email: 'zainabayoubzafar@gmail.com',
    phone: '+92 3287152189',
    linkedin: 'https://linkedin.com/in/zainab-zafar-/',
    github: 'https://github.com/Zainab-Ayoub',
  };

  const skillGroups = [
    {
      title: 'MERN Stack',
      skills: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    },
    {
      title: 'Languages',
      skills: ['JavaScript (ES6+)', 'Python', 'C++', 'HTML5', 'CSS3'],
    },
    {
      title: 'Databases',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
    },
    {
      title: 'Data Science & ML',
      skills: ['Pandas', 'NumPy', 'PyTorch', 'Data Visualization'],
    },
    {
      title: 'Cloud & Tools',
      skills: ['AWS (EC2, S3)', 'Apache Kafka', 'REST APIs', 'Git/GitHub'],
    },
    {
      title: 'Soft Skills',
      skills: ['Team Collaboration', 'Problem Solving', 'Communication'],
    },
  ];

  const projects = [
    {
      name: 'Real-Time Global Climate Dashboard',
      description:
        'Live dashboard visualizing CO2 levels, temperature anomalies, and emissions with streaming data pipelines.',
      highlights: [
        'Integrated Apache Kafka for real-time streams',
        'Connected live APIs for up-to-date metrics',
      ],
      tags: ['Kafka', 'APIs', 'Data Viz'],
      link: 'https://github.com/Zainab-Ayoub/RealTimeGlobalClimateAnalysisDashboard',
    },
    {
      name: 'Top-Down 2D Game (Unity)',
      description:
        'Interactive adventure game with combat mechanics, enemy AI, and inventory systems.',
      highlights: ['C# and Unity 2D', 'Balanced gameplay & progression'],
      tags: ['Unity', 'C#', 'Game Dev'],
      link: 'https://github.com/Zainab-Ayoub/Top-Down-Game',
    },
    {
      name: 'FGSM Attack Implementation',
      description:
        'Adversarial attack to test CNN robustness and explore defense strategies.',
      highlights: ['PyTorch implementation', 'Model vulnerability analysis'],
      tags: ['PyTorch', 'Security', 'ML'],
      link: 'https://github.com/Zainab-Ayoub/Neural_Network_Security_Analysis_Tool',
    },
    {
      name: 'Full-Stack E-Commerce Platform',
      description:
        'Complete e-commerce app with auth, cart, and checkout features.',
      highlights: ['React + Redux frontend', 'Node/Express + MongoDB backend'],
      tags: ['React', 'Node.js', 'MongoDB'],
      link: 'https://github.com/Zainab-Ayoub/proshop',
    },
    {
      name: 'Conversational AI App',
      description:
        'Chat app using OpenAI API for real-time responses and user management.',
      highlights: ['Next.js frontend', 'MongoDB persistence'],
      tags: ['Next.js', 'OpenAI', 'MongoDB'],
      link: 'https://github.com/Zainab-Ayoub',
    },
    {
      name: 'Twitter-like Social App',
      description:
        'Social platform with authentication, posting, and feed experience.',
      highlights: ['Node.js + MongoDB', 'Secure auth and APIs'],
      tags: ['Node.js', 'MongoDB', 'REST'],
      link: 'https://github.com/Zainab-Ayoub',
    },
  ];

  const githubRepos = [
    {
      name: 'scientific_calculator',
      description: 'Interactive calculator with modern UI.',
      tech: ['JavaScript', 'UI'],
      link: 'https://github.com/Zainab-Ayoub/scientific_calculator',
    },
    {
      name: 'ai_detector',
      description: 'ML-based AI text detector experiments.',
      tech: ['Python', 'ML'],
      link: 'https://github.com/Zainab-Ayoub/ai_detector',
    },
    {
      name: 'book_recommender',
      description: 'Recommendation system for books and ratings.',
      tech: ['Python', 'Data'],
      link: 'https://github.com/Zainab-Ayoub/book_recommender',
    },
    {
      name: 'quiz_and_survey_application',
      description: 'Quiz builder with survey workflows.',
      tech: ['HTML', 'CSS', 'JS'],
      link: 'https://github.com/Zainab-Ayoub/quiz_and_survey_application',
    },
    {
      name: 'MediShare',
      description: 'Healthcare sharing platform prototype.',
      tech: ['TypeScript'],
      link: 'https://github.com/Zainab-Ayoub/MediShare',
    },
    {
      name: 'RealTimeGlobalClimateAnalysisDashboard',
      description: 'Streaming analytics dashboard.',
      tech: ['HTML', 'Data Viz'],
      link: 'https://github.com/Zainab-Ayoub/RealTimeGlobalClimateAnalysisDashboard',
    },
  ];

  const certifications = [
    'Mathematics for Machine Learning (Imperial College London)',
    'IBM Backend Development Specialization (IBM)',
    'Deloitte Virtual Internship (Forage)',
    'Applied Data Science with Python (University of Michigan)',
  ];

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav__brand">{profile.name}</div>
        <div className="nav__links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav__cta" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>

      <header className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Hello, I am</p>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p className="hero__summary">{profile.summary}</p>
          <div className="hero__actions">
            <a className="button button--primary" href={`mailto:${profile.email}`}>
              Email Me
            </a>
            <a className="button button--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <div className="hero__meta">
            <span>{profile.location}</span>
            <span>{profile.phone}</span>
          </div>
        </div>
        <div className="hero__card">
          <div className="hero__card-title">Highlights</div>
        <div className="hero__card-item">
          <span className="pill">Full-Stack</span>
          <p>MERN stack projects with real-world features.</p>
        </div>
          <div className="hero__card-item">
            <span className="pill">MERN Stack</span>
            <p>Hands-on with React, Node.js, and MongoDB.</p>
          </div>
          <div className="hero__card-item">
            <span className="pill">Data Science</span>
            <p>Pandas, NumPy, and PyTorch for ML projects.</p>
          </div>
        </div>
      </header>

      <section id="about" className="section">
        <div className="section__header">
          <h3>About</h3>
          <p>
            I build full-stack apps and data-driven products with a focus on clean UI,
            scalable architecture, and impactful user experiences.
          </p>
        </div>
        <div className="about">
          <div className="about__card">
            <h4>What I do</h4>
            <p>
              Full-stack development, API design, and dashboards that translate complex
              data into clear, usable insights.
            </p>
          </div>
          <div className="about__card">
            <h4>What I value</h4>
            <p>
              Collaboration, thoughtful problem solving, and building products that feel
              fast and intuitive.
            </p>
          </div>
          <div className="about__card">
            <h4>Currently exploring</h4>
            <p>Streaming analytics, ML model robustness, and responsive UI systems.</p>
          </div>
        </div>
      </section>

      <section id="skills" className="section section--alt">
        <div className="section__header">
          <h3>Skills</h3>
          <p>Tools and technologies I work with regularly.</p>
        </div>
        <div className="grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="card">
              <h4>{group.title}</h4>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section__header">
          <h3>Featured Projects</h3>
          <p>Selected work spanning web apps, ML, and real-time dashboards.</p>
        </div>
        <div className="grid grid--wide">
          {projects.map((project) => (
            <div key={project.name} className="card card--project">
              <div>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
              <div className="card__footer">
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="section__header">
          <h3>GitHub Repositories</h3>
          <p>More projects and experiments from my GitHub.</p>
        </div>
        <div className="grid">
          {githubRepos.map((repo) => (
            <div key={repo.name} className="card">
              <h4>{repo.name}</h4>
              <p>{repo.description}</p>
              <div className="tags">
                {repo.tech.map((tech) => (
                  <span key={tech} className="tag tag--soft">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={repo.link} target="_blank" rel="noreferrer">
                View Repo
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <div className="section__header">
          <h3>Education</h3>
          <p>Academic foundation and achievements.</p>
        </div>
        <div className="education">
          <div className="card">
            <h4>University of Central Punjab</h4>
            <p>Bachelor of Science in Computer Science</p>
            <div className="education__meta">
              <span>Nov 2023 – Aug 2027</span>
            </div>
            <ul>
              <li>Focused on software engineering and data science</li>
              <li>Hands-on coursework in full-stack development</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="section__header">
          <h3>Certifications</h3>
          <p>Continuous learning across data science and backend development.</p>
        </div>
        <div className="grid">
          {certifications.map((certification) => (
            <div key={certification} className="card card--compact">
              <p>{certification}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="section__header">
          <h3>Contact</h3>
          <p>Let’s build something great together.</p>
        </div>
        <div className="contact">
          <a className="contact__card" href={`mailto:${profile.email}`}>
            <span>Email</span>
            <strong>{profile.email}</strong>
          </a>
          <a className="contact__card" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <strong>linkedin.com/in/zainab-zafar-/</strong>
          </a>
          <a className="contact__card" href={profile.github} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <strong>github.com/Zainab-Ayoub</strong>
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 {profile.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
