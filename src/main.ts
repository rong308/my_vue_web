import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div class="tech-container">
  <div class="language-switcher">
    <button id="lang-zh" class="lang-btn">中文</button>
    <button id="lang-en" class="lang-btn active">English</button>
  </div>
  <div class="hero-section">
    <div class="hero-content">
      <h1 class="hero-title">
        <span class="hero-name">Mr Su</span>
        <span class="hero-title-secondary" data-lang-key="title-secondary">Full-Stack Developer</span>
      </h1>
      <p class="hero-description" data-lang-key="hero-description">
        Passionate about building innovative web applications with cutting-edge technologies.
        Specializing in Vue.js, TypeScript, and cloud computing.
      </p>
      <div class="hero-buttons">
        <a href="#skills" class="btn-primary" data-lang-key="btn-skills">Skills</a>
        <a href="#projects" class="btn-secondary" data-lang-key="btn-projects">Projects</a>
      </div>
    </div>
    <div class="hero-visual">
      <div class="tech-orb">
        <div class="orb-core"></div>
        <div class="orb-rings">
          <div class="ring ring-1"></div>
          <div class="ring ring-2"></div>
          <div class="ring ring-3"></div>
        </div>
      </div>
    </div>
  </div>

  <div class="section-divider"></div>

  <section id="skills" class="skills-section">
    <h2 class="section-title" data-lang-key="section-skills">Technical Skills</h2>
    <div class="skills-grid">
      <div class="skill-card">
        <div class="skill-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
        </div>
        <h3 data-lang-key="skill-frontend">Frontend</h3>
        <ul>
          <li>Vue.js 3</li>
          <li>TypeScript</li>
          <li>React</li>
          <li>HTML5 / CSS3</li>
          <li>Tailwind CSS</li>
        </ul>
      </div>
      <div class="skill-card">
        <div class="skill-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
        </div>
        <h3 data-lang-key="skill-backend">Backend</h3>
        <ul>
          <li>Node.js</li>
          <li>Express</li>
          <li>Python</li>
          <li>PostgreSQL</li>
          <li>MongoDB</li>
        </ul>
      </div>
      <div class="skill-card">
        <div class="skill-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
        </div>
        <h3 data-lang-key="skill-devops">DevOps</h3>
        <ul>
          <li>Docker</li>
          <li>CI/CD</li>
          <li>AWS</li>
          <li>Git</li>
          <li>Linux</li>
        </ul>
      </div>
    </div>
  </section>

  <div class="section-divider"></div>

  <section id="projects" class="projects-section">
    <h2 class="section-title" data-lang-key="section-projects">Projects</h2>
    <div class="projects-grid">
      <div class="project-card">
        <div class="project-image">
          <div class="project-image-overlay">
            <span class="project-tech">Vue 3 + TypeScript</span>
          </div>
        </div>
        <h3 data-lang-key="project-dashboard">Smart Dashboard</h3>
        <p data-lang-key="project-dashboard-desc">Real-time analytics dashboard with interactive charts and data visualization.</p>
      </div>
      <div class="project-card">
        <div class="project-image">
          <div class="project-image-overlay">
            <span class="project-tech">Node.js + MongoDB</span>
          </div>
        </div>
        <h3 data-lang-key="project-ecommerce">E-commerce Platform</h3>
        <p data-lang-key="project-ecommerce-desc">Full-featured online store with payment integration and user management.</p>
      </div>
      <div class="project-card">
        <div class="project-image">
          <div class="project-image-overlay">
            <span class="project-tech">React + AWS</span>
          </div>
        </div>
        <h3 data-lang-key="project-storage">Cloud Storage App</h3>
        <p data-lang-key="project-storage-desc">Secure file storage application with authentication and file sharing capabilities.</p>
      </div>
    </div>
  </section>

  <div class="section-divider"></div>

  <section class="contact-section">
    <h2 class="section-title" data-lang-key="section-contact">Get in Touch</h2>
    <div class="contact-info">
      <div class="contact-item">
        <div class="contact-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </div>
        <span>shichun00@qq.com</span>
      </div>
      <div class="contact-item">
        <div class="contact-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        </div>
        <span>18998782499</span>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="footer-content">
      <p data-lang-key="footer-copyright">© 2026 Mr Su. All rights reserved.</p>
      <div class="social-links">
        <a href="#" class="social-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
        </a>
        <a href="#" class="social-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        </a>
        <a href="#" class="social-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
          </svg>
        </a>
      </div>
    </div>
  </footer>
</div>
`

// Translation object
const translations = {
  en: {
    'title-secondary': 'Full-Stack Developer',
    'hero-description': 'Passionate about building innovative web applications with cutting-edge technologies. Specializing in Vue.js, TypeScript, and cloud computing.',
    'btn-skills': 'Skills',
    'btn-projects': 'Projects',
    'section-skills': 'Technical Skills',
    'skill-frontend': 'Frontend',
    'skill-backend': 'Backend',
    'skill-devops': 'DevOps',
    'section-projects': 'Projects',
    'project-dashboard': 'Smart Dashboard',
    'project-dashboard-desc': 'Real-time analytics dashboard with interactive charts and data visualization.',
    'project-ecommerce': 'E-commerce Platform',
    'project-ecommerce-desc': 'Full-featured online store with payment integration and user management.',
    'project-storage': 'Cloud Storage App',
    'project-storage-desc': 'Secure file storage application with authentication and file sharing capabilities.',
    'section-contact': 'Get in Touch',
    'footer-copyright': '© 2026 Mr Su. All rights reserved.'
  },
  zh: {
    'title-secondary': '全栈开发者',
    'hero-description': '热衷于使用前沿技术构建创新的Web应用程序。专注于Vue.js、TypeScript和云计算。',
    'btn-skills': '技能',
    'btn-projects': '项目',
    'section-skills': '技术技能',
    'skill-frontend': '前端',
    'skill-backend': '后端',
    'skill-devops': '开发运维',
    'section-projects': '项目',
    'project-dashboard': '智能仪表盘',
    'project-dashboard-desc': '具有交互式图表和数据可视化的实时分析仪表盘。',
    'project-ecommerce': '电子商务平台',
    'project-ecommerce-desc': '具有支付集成和用户管理的全功能在线商店。',
    'project-storage': '云存储应用',
    'project-storage-desc': '具有身份验证和文件共享功能的安全文件存储应用程序。',
    'section-contact': '联系我们',
    'footer-copyright': '© 2026 Mr Su. 保留所有权利。'
  }
};

// Function to change language
function changeLanguage(lang: string) {
  
  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById(`lang-${lang}`)?.classList.add('active');
  
  // Translate all elements with data-lang-key
  document.querySelectorAll('[data-lang-key]').forEach(element => {
    const key = element.getAttribute('data-lang-key');
    if (key && translations[lang as keyof typeof translations][key as keyof typeof translations.en]) {
      element.textContent = translations[lang as keyof typeof translations][key as keyof typeof translations.en];
    }
  });
}

// Add event listeners to language buttons
document.getElementById('lang-zh')?.addEventListener('click', () => changeLanguage('zh'));
document.getElementById('lang-en')?.addEventListener('click', () => changeLanguage('en'));
