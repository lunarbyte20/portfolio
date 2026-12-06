// Main JavaScript entry point
import { portfolioContent } from '../data/content.js?v=15';
import { initTheme } from './theme.js';
import { initNavbar } from './navbar.js';
import { initScrollProgress } from './scrollprogress.js';
import { initAnimations } from './animations.js?v=7';
import { initCounter } from './counter.js';
import { initForm } from './form.js';



// Wait for DOM to load
const init = () => {
  // 1. Inject content dynamically from content.js
  injectPortfolioData();



  // 2. Initialize all interactive JS features
  initTheme();
  initNavbar();
  initScrollProgress();
  initCounter();
  initForm();
  initLightbox();
  initCertCarousel();
  initFaq();
  initRoiCalculator();

  // Wait for full window load (including fonts/CDNs) before running animations
  if (document.readyState === 'complete') {
    initAnimations();
  } else {
    window.addEventListener('load', () => {
      initAnimations();
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function injectPortfolioData() {
  const data = portfolioContent;

  // --- Hero Section ---
  const heroName = document.getElementById('heroName');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDescription');
  const contactEmailLink = document.getElementById('contactEmailLink');
  const heroEmailSocial = document.getElementById('heroEmailSocial');

  if (heroName) heroName.textContent = data.personal.name;
  if (heroTitle) heroTitle.textContent = data.personal.title;
  if (heroDesc) heroDesc.textContent = data.personal.introDescription;
  if (contactEmailLink) {
    contactEmailLink.textContent = data.personal.email;
    contactEmailLink.href = `mailto:${data.personal.email}`;
  }
  if (heroEmailSocial) {
    heroEmailSocial.href = `mailto:${data.personal.email}`;
  }

  // --- About Stats ---
  const statsGrid = document.getElementById('statsGrid');
  if (statsGrid) {
    statsGrid.innerHTML = data.stats.map((stat, index) => {
      // Rotate 3 styles for stat cards
      // Stat 1: default card, red number
      // Stat 2: accent red card, cream number
      // Stat 3: cream card, red number
      let cardStyleClass = '';
      if (index === 0) {
        cardStyleClass = 'card-default';
      } else if (index === 1) {
        cardStyleClass = 'card-accent';
      } else {
        cardStyleClass = 'card-light';
      }

      return `
        <div class="card stat-card ${cardStyleClass}">
          <div class="stat-number card-accent-detail" data-target="${stat.number}" data-suffix="${stat.suffix}">0</div>
          <div class="stat-label">${stat.label}</div>
          <div class="stat-desc card-text-muted">${stat.description}</div>
        </div>
      `;
    }).join('');
  }


  // --- Services Slider Cards ---
  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = data.services.map((service) => {
      const style = service.cardStyle; // 'dark', 'red', or 'cream'
      const cardClass = style === 'dark' ? 'svc-dark' : style === 'red' ? 'svc-red' : 'svc-cream';

      return `
        <div class="service-card ${cardClass}">
          <div class="service-icon-wrapper">
            <i class="${service.icon} service-icon"></i>
          </div>
          <h3 class="service-title">${service.title}</h3>
          <p class="service-desc">${service.description}</p>
          <p class="service-long-desc">${service.longDescription}</p>
        </div>
      `;
    }).join('');
  }

  // --- Skills: interactive categories + toolbox ---
  const skillsGroupsContainer = document.getElementById('skillsGroupsContainer');
  const toolsBentoGrid = document.getElementById('toolsBentoGrid');
  if (skillsGroupsContainer && toolsBentoGrid) {
    const cats = data.skills.categories;
    skillsGroupsContainer.innerHTML = cats.map((group, i) => `
      <article class="sk-row" data-cat="${i}" tabindex="0" role="button" aria-expanded="false">
        <div class="sk-row-head">
          <span class="sk-row-num">${String(i + 1).padStart(2, '0')}</span>
          <div class="sk-row-text">
            <h4 class="sk-row-title">${group.name}</h4>
            <p class="sk-row-blurb">${group.blurb || ''}</p>
          </div>
          <i class="fa-solid fa-arrow-right sk-row-go"></i>
        </div>
        <div class="sk-row-body"><div class="sk-row-tags">
          ${group.tags.map(tag => `<span class="pill-skill">${tag}</span>`).join('')}
        </div></div>
      </article>
    `).join('');

    toolsBentoGrid.innerHTML = data.skills.tools.map((tool, i) => `
        <div class="sk-tool" tabindex="0" data-cats="${(tool.cats || []).join(',')}">
          <span class="sk-tool-idx">${String(i + 1).padStart(2, '0')}</span>
          <i class="${tool.iconClass} sk-tool-icon"></i>
          <span class="sk-tool-name">${tool.name}</span>
        </div>
      `).join('');

    const rows = [...skillsGroupsContainer.querySelectorAll('.sk-row')];
    const tools = [...toolsBentoGrid.querySelectorAll('.sk-tool')];
    const hint = document.getElementById('skHint');
    let closeTimer;
    const setActive = idx => {
      rows.forEach((r, i) => {
        r.classList.toggle('active', i === idx);
        r.setAttribute('aria-expanded', String(i === idx));
      });
      tools.forEach(t => {
        const mine = idx >= 0 && t.dataset.cats.split(',').filter(Boolean).includes(String(idx));
        t.classList.toggle('lit', mine);
        t.classList.toggle('dim', idx >= 0 && !mine);
      });
      if (hint) {
        hint.textContent = idx >= 0
          ? `${tools.filter(t => t.classList.contains('lit')).length} tools for ${cats[idx].name}`
          : '';
      }
    };
    const open = i => { clearTimeout(closeTimer); setActive(i); };
    const closeSoon = () => { clearTimeout(closeTimer); closeTimer = setTimeout(() => setActive(-1), 120); };
    // Hover devices: hover opens, leaving closes. Touch devices: tap toggles, tap outside closes.
    const canHover = window.matchMedia('(hover: hover)').matches;
    rows.forEach((r, i) => {
      if (canHover) {
        r.addEventListener('mouseenter', () => open(i));
        r.addEventListener('focus', () => open(i));
        r.addEventListener('click', () => open(i));
      } else {
        r.addEventListener('click', () => {
          clearTimeout(closeTimer);
          setActive(r.classList.contains('active') ? -1 : i);
        });
      }
    });
    if (!canHover) {
      document.addEventListener('click', e => {
        if (!skillsGroupsContainer.contains(e.target)) setActive(-1);
      });
    }
    if (canHover) skillsGroupsContainer.addEventListener('mouseleave', closeSoon);
    skillsGroupsContainer.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    skillsGroupsContainer.addEventListener('focusout', e => {
      if (!skillsGroupsContainer.contains(e.relatedTarget)) closeSoon();
    });
    setActive(-1);
  }

  // --- Work & Projects ---
  const projectsGrid = document.getElementById('projectsGrid');
  const allProjectsGrid = document.getElementById('allProjectsGrid');
  const isPagesDir = window.location.pathname.includes('/pages/') || window.location.pathname.includes('\\pages\\');
  const pagePrefix = isPagesDir ? '' : 'pages/';

  const buildProjectCardHTML = (project, extraClass = '', index = 0) => {
    const cardClass = `proj-${project.cardStyle}`;
    const visualHTML = project.image
      ? `<img src="${isPagesDir ? '../' : ''}${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">`
      : `
        <div class="card-visual-fallback">
          <span class="card-visual-num">${String(index + 1).padStart(2, '0')}</span>
          <i class="${project.icon || 'fa-solid fa-layer-group'} card-visual-icon"></i>
          <div class="card-visual-tools">${(project.tools || []).slice(0, 4).map(t => `<span>${t}</span>`).join('')}</div>
        </div>
      `;
    const badgeHTML = project.badge
      ? `<span class="project-status-badge">${project.badge}</span>`
      : '';

    return `
      <div class="project-card ${cardClass} ${extraClass}" data-filter-key="${project.filterKey || 'all'}">
        <div class="card-image">
          ${badgeHTML}
          ${visualHTML}
        </div>
        <a href="${pagePrefix}${project.link}" class="project-card-link">
          <div class="project-card-body">
            <span class="project-category">${project.category}</span>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            ${project.result || (project.outcomes && project.outcomes[0]) ? `<p class="project-result-line"><b>Result</b> ${project.result || project.outcomes[0]}</p>` : ''}
            <span class="project-view-link">View case study &rarr;</span>
          </div>
        </a>
      </div>
    `;
  };

  const renderHomeProjects = (filter = 'all') => {
    if (!projectsGrid) return;

    const filteredProjects =
      filter === 'all'
        ? data.projects.filter(p => !p.isHidden)
        : data.projects.filter(p => p.filterKey === filter);

    const cardsHTML = filteredProjects.map((p, i) => buildProjectCardHTML(p, '', i)).join('');

    const viewMoreCardHTML = `
      <a href="${pagePrefix}all-projects.html" class="project-card view-more-card" style="text-decoration: none;">
        <div class="view-more-content">
          <i class="fa-solid fa-plus view-more-icon"></i>
          <h3 class="view-more-title">View All Projects</h3>
          <p class="view-more-desc">Explore every build &amp; workflow</p>
        </div>
      </a>
    `;

    projectsGrid.innerHTML = cardsHTML + viewMoreCardHTML;
  };

  let allFilter = 'all';
  let allQuery = '';
  const projectCountEl = document.getElementById('projectCount');

  const matchesQuery = (p, q) => {
    if (!q) return true;
    const hay = ([p.title, p.description, p.category, (p.tools || []).join(' ')]).join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).every(word => hay.includes(word));
  };

  const renderAllProjects = (filter = allFilter, query = allQuery) => {
    if (!allProjectsGrid) return;
    allFilter = filter;
    allQuery = query;

    const filtered = data.projects.filter(p =>
      (filter === 'all' || p.filterKey === filter) && matchesQuery(p, query)
    );

    const cards = filtered.map((p, i) => buildProjectCardHTML(p, 'all-project-card', i)).join('');
    const ctaCard = `
      <a href="../index.html#contact" class="project-card all-project-card cta-project-card">
        <div class="cta-project-inner">
          <span class="cta-project-kicker">${filtered.length ? 'Your project' : 'No match yet'}</span>
          <h3 class="cta-project-title">${filtered.length ? "Don't see what you need?" : "Let's build it anyway."}</h3>
          <p class="cta-project-desc">Describe the problem in plain words. I'll tell you the simplest way to fix it.</p>
          <span class="project-view-link">Tell me what you need &rarr;</span>
        </div>
      </a>`;
    allProjectsGrid.innerHTML = cards + ctaCard;

    if (projectCountEl) {
      projectCountEl.textContent = `Showing ${filtered.length} of ${data.projects.length} projects`;
    }
  };

  renderHomeProjects('all');
  renderAllProjects('all', '');

  // --- Project Filters interaction ---
  const projectFilters = document.getElementById('projectFilters');
  if (projectFilters) {
    const filterBtns = projectFilters.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter') || 'all';
        renderHomeProjects(filterValue);
        renderAllProjects(filterValue, allQuery);
      });
    });
  }

  const projectSearch = document.getElementById('projectSearch');
  if (projectSearch) {
    projectSearch.addEventListener('input', () => renderAllProjects(allFilter, projectSearch.value.trim()));
  }

  if (allProjectsGrid) {
    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        // Heading + description are revealed by animations.js; animating them here too
        // made the two tweens fight and left the description invisible.
        gsap.from(".work-toolbar", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out"
        });
        gsap.from(".all-project-card", {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          delay: 0.4
        });
      }
    }, 100);
  }

  // --- Contact Social Buttons ---
  const contactSocialsContainer = document.getElementById('contactSocialsContainer');
  if (contactSocialsContainer) {
    contactSocialsContainer.innerHTML = data.socials.map(social => {
      let iconHtml = '';
      if (social.iconClass === 'github') {
        iconHtml = `<i class="fa-brands fa-github"></i>`;
      } else if (social.iconClass === 'linkedin') {
        iconHtml = `<i class="fa-brands fa-linkedin-in"></i>`;
      } else if (social.iconClass === 'dribbble') {
        iconHtml = `<i class="fa-brands fa-dribbble"></i>`;
      } else {
        iconHtml = `<i class="fa-brands fa-instagram"></i>`;
      }

      return `
        <a href="${social.url}" target="_blank" rel="noopener noreferrer" class="btn-social" aria-label="${social.name}">
          ${iconHtml}
        </a>
      `;
    }).join('');
  }

  // --- Footer Copyright ---
  const footerCopyright = document.getElementById('footerCopyright');
  if (footerCopyright) footerCopyright.textContent = data.personal.copyright;
}

function initLightbox() {
  const lightbox = document.getElementById('certLightbox');
  const closeBtn = document.getElementById('certLightboxClose');
  const triggers = document.querySelectorAll('.cert-badge-trigger');

  if (!lightbox || !closeBtn || triggers.length === 0) return;

  const closeLightbox = () => {
    lightbox.classList.remove('active');
  };

  const lightboxImg = document.getElementById('certLightboxImg');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (lightboxImg && trigger.dataset.imgSrc) {
        lightboxImg.src = trigger.dataset.imgSrc;
      }
      lightbox.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

function initCertCarousel() {
  const carousel = document.querySelector('.cert-carousel');
  const dots = document.querySelectorAll('.cert-dot');

  if (!carousel || dots.length === 0) return;

  carousel.addEventListener('scroll', () => {
    // Calculate which card is currently most visible
    const scrollLeft = carousel.scrollLeft;
    const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
    const gap = 20; // from CSS gap: 20px
    const index = Math.round(scrollLeft / (cardWidth + gap));

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  });

  // Optional: Make dots clickable to scroll to card
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
      const gap = 20;
      carousel.scrollTo({
        left: i * (cardWidth + gap),
        behavior: 'smooth'
      });
    });
  });

  // Prev / Next button functionality
  const prevBtn = document.getElementById('certPrevBtn');
  const nextBtn = document.getElementById('certNextBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
      const gap = 20;
      carousel.scrollBy({
        left: -(cardWidth + gap),
        behavior: 'smooth'
      });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.cert-card').offsetWidth;
      const gap = 20;
      carousel.scrollBy({
        left: (cardWidth + gap),
        behavior: 'smooth'
      });
    });
  }
}

// --- FAQ Accordion Logic ---
function initFaq() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      // Toggle current item
      const isActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach(faq => faq.classList.remove('active'));

      // If it wasn't active, open it
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// --- ROI Calculator Logic ---
function initRoiCalculator() {
  const hoursInput = document.getElementById('roiHours');
  const rateInput = document.getElementById('roiRate');
  const hoursDisplay = document.getElementById('roiHoursDisplay');
  const rateDisplay = document.getElementById('roiRateDisplay');
  const resultMonthly = document.getElementById('roiResultMonthly');
  const resultYearly = document.getElementById('roiResultYearly');
  const currencySelect = document.getElementById('roiCurrency');

  if (!hoursInput || !rateInput || !resultMonthly || !resultYearly) return;

  function calculateROI() {
    const hours = parseFloat(hoursInput.value) || 0;
    const rate = parseFloat(rateInput.value) || 0;
    const currency = currencySelect ? currencySelect.value : '$';

    // Update displays
    if (hoursDisplay) hoursDisplay.textContent = hours;
    if (rateDisplay) rateDisplay.textContent = currency + rate;

    // Assume 75% reduction in manual hours
    const hoursSavedPerWeek = hours * 0.75;
    const weeklySavings = hoursSavedPerWeek * rate;
    const monthlySavings = weeklySavings * 4.33; // Avg weeks in a month
    const yearlySavings = weeklySavings * 52;

    // Format numbers
    resultMonthly.textContent = currency + Math.round(monthlySavings).toLocaleString();
    resultYearly.textContent = currency + Math.round(yearlySavings).toLocaleString();
  }

  hoursInput.addEventListener('input', calculateROI);
  rateInput.addEventListener('input', calculateROI);
  if (currencySelect) currencySelect.addEventListener('change', calculateROI);

  // Initial calculation
  calculateROI();
}


// --- Copy email button ---
document.addEventListener('click', e => {
  const btn = e.target.closest('.contact-copy');
  if (!btn) return;
  const done = () => {
    btn.classList.add('copied');
    btn.querySelector('span').textContent = 'Copied!';
    setTimeout(() => { btn.classList.remove('copied'); btn.querySelector('span').textContent = 'Copy'; }, 1800);
  };
  if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy).then(done, done);
  else done();
});
