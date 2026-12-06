import { initNavbar } from './navbar.js';
import { portfolioContent } from '../data/content.js?v=15';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();

  // Theme Toggle logic for project detail page
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.classList.contains('light') ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.classList.remove(current);
      document.documentElement.classList.add(next);
      localStorage.setItem('theme', next);
    });
  }

  // Dynamic Case Study Hydration from data/content.js
  const projects = portfolioContent.projects || [];
  if (projects.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');
  const currentIndex = Math.max(
    0,
    projects.findIndex(p => p.id === projectId)
  );
  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  document.title = `${project.title} | JN`;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  };

  setText('projectBreadcrumb', project.title);
  setText('projectCategoryLabel', project.category);
  setText('projectHeadline', project.title);
  setText('projectYearHero', project.year || '2026');
  setText('projectYearSidebar', project.year || '2026');
  setText('projectCategorySidebar', project.category);
  setText('projectOverview', project.overview || project.description);
  setText('projectProblem', project.problem || '');
  setText('projectSolution', project.solution || '');
  setText('projectHeroSubtitle', project.category);

  // Optional fields: result headline, live link, screenshots
  const resultEl = document.getElementById('projectResult');
  if (resultEl && project.result) {
    resultEl.textContent = project.result;
    resultEl.hidden = false;
  }
  const liveLink = document.getElementById('projectLiveLink');
  if (liveLink && project.liveUrl) {
    liveLink.href = project.liveUrl;
    liveLink.hidden = false;
  }
  const gallery = document.getElementById('projectGallery');
  if (Array.isArray(project.images) && project.images.length) {
    // All screenshots go in a slider inside the browser frame
    const browser = document.getElementById('projectVisualBanner');
    const body = document.getElementById('projectVisualBody');
    if (browser && body) {
      browser.classList.add('has-shot');
      const imgs = project.images;
      body.innerHTML = `
        <div class="case-slider">
          <div class="case-slides">${imgs.map(src => `<div class="case-slide" style="--bg:url('../${src}')"><img src="../${src}" alt="${project.title} screenshot"></div>`).join('')}</div>
          ${imgs.length > 1 ? `
          <button class="case-slider-btn prev" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>
          <button class="case-slider-btn next" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>
          <div class="case-slider-dots">${imgs.map((_, i) => `<button aria-label="Image ${i + 1}"></button>`).join('')}</div>` : ''}
        </div>`;
      if (imgs.length > 1) {
        const track = body.querySelector('.case-slides');
        const dots = body.querySelectorAll('.case-slider-dots button');
        let idx = 0;
        const go = n => {
          idx = (n + imgs.length) % imgs.length;
          track.style.transform = `translateX(-${idx * 100}%)`;
          dots.forEach((d, i) => d.classList.toggle('on', i === idx));
        };
        body.querySelector('.prev').addEventListener('click', () => go(idx - 1));
        body.querySelector('.next').addEventListener('click', () => go(idx + 1));
        dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
        go(0);
      }
    }
  }
  setText('projectBrowserUrl', `portfolio / ${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`);
  setText('projectBannerNo', String(currentIndex + 1).padStart(2, '0'));

  const heroIcon = document.getElementById('projectHeroIcon');
  if (heroIcon && project.icon) {
    heroIcon.className = project.icon;
  }

  const toolsHTML = (project.tools || [])
    .map(tool => `<span class="tool-pill">${tool}</span>`)
    .join('');

  const toolsHero = document.getElementById('projectToolsHero');
  const toolsSidebar = document.getElementById('projectToolsSidebar');
  if (toolsHero) toolsHero.innerHTML = toolsHTML;
  if (toolsSidebar) toolsSidebar.innerHTML = toolsHTML;

  const outcomesList = document.getElementById('projectOutcomes');
  if (outcomesList && Array.isArray(project.outcomes)) {
    outcomesList.innerHTML = project.outcomes
      .map(item => `<li><i class="fa-solid fa-check"></i><span>${item}</span></li>`)
      .join('');
  }

  const statusSidebar = document.getElementById('projectStatusSidebar');
  if (statusSidebar) {
    const statusText = project.badge || 'Completed';
    statusSidebar.innerHTML = `<span class="status-dot completed"></span>${statusText}`;
  }

  const pad = n => String(n).padStart(2, '0');
  setText('projectFileNo', `${pad(currentIndex + 1)} / ${pad(projects.length)}`);
  setText('nextProjectNo', pad(((currentIndex + 1) % projects.length) + 1));
  setText('nextProjectTitle', nextProject.title);
  const nextLink = document.getElementById('nextProjectLink');
  if (nextLink) {
    nextLink.href = `project.html?id=${nextProject.id}`;
  }

  const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
  const prevProject = projects[prevIndex];
  setText('prevProjectNo', pad(prevIndex + 1));
  setText('prevProjectTitle', prevProject.title);
  const prevLink = document.getElementById('prevProjectLink');
  if (prevLink) prevLink.href = `project.html?id=${prevProject.id}`;

  // Reveal sections as they scroll into view
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
    setTimeout(() => revealEls.forEach(el => el.classList.add('in')), 2500);
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // Footer copyright
  setText('footerCopyright', portfolioContent.personal.copyright);
});
