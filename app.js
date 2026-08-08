/**
 * DHRUBO DUTI BISWAS — PERSONAL DIGITAL CV & PORTFOLIO
 * Dynamic Client-Side Controller & Real-Time Store Rendering
 */

(function () {
  'use strict';

  /* =========================================================================
     1. TOAST NOTIFICATION HELPER
     ========================================================================= */
  function showToast(message, duration = 3000) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  /* =========================================================================
     2. DYNAMIC CONTENT INGESTION FROM PORTFOLIO STORE
     ========================================================================= */
  function renderDynamicContent() {
    if (!window.PortfolioStore) return;
    const data = window.PortfolioStore.getData();

    // 2.1 HERO
    if (data.hero) {
      const hero = data.hero;
      const leftName = document.querySelector('.hero-left-name');
      if (leftName && hero.name) leftName.textContent = hero.name;

      const roles = document.querySelector('.hero-left-roles');
      if (roles) {
        roles.innerHTML = `
          <span class="role-line">${hero.role1 || 'Marketing Strategist'}</span>
          <span class="role-line">${hero.role2 || 'AI Prompt Expert | Economics'}</span>
        `;
      }

      const leftIntro = document.querySelector('.hero-left-intro');
      if (leftIntro && hero.intro) leftIntro.textContent = hero.intro;

      // Statement Stack
      const statementStack = document.querySelector('.hero-statement-stack');
      if (statementStack) {
        statementStack.innerHTML = `
          <span class="statement-word">${hero.headlineLead || 'I TURN'}</span>
          <span class="statement-word">${hero.headlineMid || 'MARKETING'}</span>
          <span class="statement-word">${hero.headlineMid2 || 'INTO'}</span>
          <span class="statement-word italic-serif">${hero.headlineItalic || 'MEASURABLE'}</span>
          <span class="statement-word">${hero.headlineEnd || 'GROWTH.'}</span>
        `;
      }

      // Metrics Strip
      const metricsStrip = document.getElementById('heroStats');
      if (metricsStrip && hero.metrics && hero.metrics.length) {
        metricsStrip.innerHTML = '';
        hero.metrics.forEach(m => {
          const div = document.createElement('div');
          div.className = 'metric-strip-item';
          div.innerHTML = `
            <div class="metric-strip-val">${m.value}</div>
            <div class="metric-strip-label">${m.label}</div>
          `;
          metricsStrip.appendChild(div);
        });
      }
    }

    // 2.2 PROFILE & PILLARS
    if (data.profile) {
      const prof = data.profile;
      const bioDiv = document.querySelector('.profile-bio-text');
      if (bioDiv && prof.paragraphs && prof.paragraphs.length) {
        bioDiv.innerHTML = prof.paragraphs.map(p => `<p>${p}</p>`).join('');
      }

      const pillarsList = document.querySelector('.profile-pillars-list');
      if (pillarsList && prof.pillars && prof.pillars.length) {
        pillarsList.innerHTML = '';
        prof.pillars.forEach(pil => {
          const item = document.createElement('div');
          item.className = 'profile-pillar-item';
          item.innerHTML = `
            <span class="pillar-bullet">${pil.number}</span>
            <div>
              <div class="pillar-content-title">${pil.title}</div>
              <div class="pillar-content-desc">${pil.desc}</div>
            </div>
          `;
          pillarsList.appendChild(item);
        });
      }
    }

    // 2.3 EXPERIENCE TIMELINE
    if (data.experience && data.experience.length) {
      const timelineDiv = document.querySelector('.experience-timeline');
      if (timelineDiv) {
        timelineDiv.innerHTML = '';
        data.experience.forEach((exp, idx) => {
          const bulletsHtml = (exp.bullets || []).map(b => `<div class="timeline-bullet-item">${b}</div>`).join('');
          const entry = document.createElement('div');
          entry.className = 'timeline-entry';
          entry.innerHTML = `
            <div class="timeline-index">${exp.index || String(idx + 1).padStart(2, '0')}</div>
            <div class="timeline-main">
              <div class="timeline-header-row">
                <h3 class="timeline-role-title">${exp.company}</h3>
                <div class="timeline-dates">${exp.dates}</div>
              </div>
              <div class="timeline-org">${exp.role}</div>
              <p class="timeline-desc">${exp.desc || ''}</p>
              <div class="timeline-bullets">
                ${bulletsHtml}
              </div>
            </div>
          `;
          timelineDiv.appendChild(entry);
        });
      }
    }

    // 2.4 SELECTED WORK
    if (data.work && data.work.length) {
      const workGrid = document.querySelector('.work-grid');
      if (workGrid) {
        workGrid.innerHTML = '';
        data.work.forEach((w, idx) => {
          const isFeatured = idx === 0 || w.featured;
          const badgesHtml = (w.metrics || []).map(m => `
            <div class="work-stat-badge">
              <span class="work-stat-val">${m.val}</span>
              <span class="work-stat-lbl">${m.label}</span>
            </div>
          `).join('');

          const card = document.createElement('div');
          card.className = `work-card ${isFeatured ? 'featured-card' : ''}`;
          
          if (isFeatured) {
            card.innerHTML = `
              <div>
                <span class="work-tag">${w.tag}</span>
                <h3 class="work-title">${w.title}</h3>
                <p class="work-desc">${w.desc}</p>
                ${w.scope ? `<div style="font-size: 0.875rem; color: var(--text-muted); line-height: 1.6;"><strong>Execution Scope:</strong> ${w.scope}</div>` : ''}
              </div>
              <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem;">
                <div class="work-metrics-badge-row" style="border-top: none; padding-top: 0;">
                  ${badgesHtml}
                </div>
              </div>
            `;
          } else {
            card.innerHTML = `
              <div>
                <span class="work-tag">${w.tag}</span>
                <h3 class="work-title">${w.title}</h3>
                <p class="work-desc">${w.desc}</p>
              </div>
              <div class="work-metrics-badge-row">
                ${badgesHtml}
              </div>
            `;
          }
          workGrid.appendChild(card);
        });
      }
    }

    // 2.5 SKILLS & EXPERTISE
    if (data.skills && data.skills.length) {
      const skillsGrid = document.querySelector('.skills-category-grid');
      if (skillsGrid) {
        skillsGrid.innerHTML = '';
        data.skills.forEach((cat, idx) => {
          const tagsHtml = (cat.tags || []).map(t => `<span class="skill-tag-item">${t}</span>`).join('');
          const block = document.createElement('div');
          block.className = 'skill-category-block';
          if (idx === data.skills.length - 1 && data.skills.length % 2 !== 0) {
            block.style.gridColumn = 'span 3';
          }
          block.innerHTML = `
            <div class="skill-cat-header">
              <h3 class="skill-cat-title">${cat.title}</h3>
              <span class="skill-cat-code">${cat.code || `CAT-0${idx + 1}`}</span>
            </div>
            <div class="skill-tag-cloud">
              ${tagsHtml}
            </div>
          `;
          skillsGrid.appendChild(block);
        });
      }
    }

    // 2.6 EDUCATION
    if (data.education && data.education.length) {
      const eduGrid = document.querySelector('.education-timeline-grid');
      if (eduGrid) {
        eduGrid.innerHTML = '';
        data.education.forEach(e => {
          const card = document.createElement('div');
          card.className = 'education-card';
          card.innerHTML = `
            <div>
              <div class="edu-degree">${e.degree}</div>
              <div class="edu-institution">${e.institution}</div>
              <span class="edu-duration">${e.duration}</span>
            </div>
            <div class="edu-details">${e.details || ''}</div>
          `;
          eduGrid.appendChild(card);
        });
      }
    }

    // 2.7 CERTIFICATIONS
    if (data.certifications && data.certifications.length) {
      const certList = document.querySelector('.credential-list');
      if (certList) {
        certList.innerHTML = '';
        data.certifications.forEach(c => {
          const item = document.createElement('div');
          item.className = 'credential-item';
          item.innerHTML = `
            <span class="cred-title">${c.title}</span>
            <span class="cred-issuer">${c.issuer}</span>
          `;
          certList.appendChild(item);
        });
      }
    }

    // 2.8 AWARDS
    if (data.awards && data.awards.length) {
      const awardsLists = document.querySelectorAll('.credential-list');
      if (awardsLists && awardsLists[1]) {
        const awardContainer = awardsLists[1];
        awardContainer.innerHTML = '';
        data.awards.forEach(a => {
          const item = document.createElement('div');
          item.className = 'award-item';
          item.innerHTML = `
            <div class="award-badge-name">${a.title}</div>
            <div class="award-event">${a.event}</div>
            <p style="font-size: 0.8125rem; color: var(--text-muted); margin-top: 0.25rem;">${a.desc || ''}</p>
          `;
          awardContainer.appendChild(item);
        });
      }
    }

    // 2.9 BEYOND MARKETING
    if (data.beyond) {
      const b = data.beyond;
      const photoDesc = document.querySelector('.beyond-card:nth-child(1) .beyond-desc');
      if (photoDesc && b.photography) photoDesc.textContent = b.photography;

      const langList = document.querySelector('.beyond-card:nth-child(2) .beyond-tag-list');
      if (langList && b.languages) {
        langList.innerHTML = b.languages.map((l, i) => `
          <div class="beyond-tag-row">
            <span>${l.language}</span>
            <strong style="color: ${i === 0 ? 'var(--accent-terracotta)' : 'var(--text-primary)'};">${l.level}</strong>
          </div>
        `).join('');
      }

      const resList = document.querySelector('.beyond-card:nth-child(3) .beyond-tag-list');
      if (resList && b.researchInterests) {
        resList.innerHTML = b.researchInterests.map(r => `
          <div class="beyond-tag-row">
            <span>${r.topic}</span>
            <strong style="color: var(--text-primary);">${r.focus}</strong>
          </div>
        `).join('');
      }
    }
  }

  /* =========================================================================
     3. THEME SWITCHER (LIGHT / DARK)
     ========================================================================= */
  function initTheme() {
    const html = document.documentElement;
    const themeBtn = document.getElementById('themeToggleBtn');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');

    // Read saved theme
    const savedTheme = localStorage.getItem('dhrubo_cv_theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateIcons(savedTheme);

    function updateIcons(theme) {
      if (theme === 'dark') {
        if (sunIcon) sunIcon.style.display = 'block';
        if (moonIcon) moonIcon.style.display = 'none';
      } else {
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'block';
      }
    }

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('dhrubo_cv_theme', newTheme);
        updateIcons(newTheme);
        showToast(`Switched to ${newTheme.toUpperCase()} mode`);
      });
    }
  }

  /* =========================================================================
     4. DOWNLOAD CV / PRINT CONTROLLER
     ========================================================================= */
  function initCvDownload() {
    const cvButtons = [
      document.getElementById('downloadCvBtn'),
      document.getElementById('heroPrintCvBtn'),
      document.getElementById('contactDownloadCvBtn'),
      document.getElementById('footerDownloadCvLink')
    ];

    cvButtons.forEach(btn => {
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          showToast('Opening CV Print & PDF View...');
          setTimeout(() => {
            window.print();
          }, 350);
        });
      }
    });
  }

  /* =========================================================================
     5. DIRECT CONTACT / NOTE FORM
     ========================================================================= */
  function initContactForm() {
    const form = document.getElementById('contactNoteForm');
    const successBox = document.getElementById('noteSuccessMessage');

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('noteName').value;
        const email = document.getElementById('noteEmail').value;
        const message = document.getElementById('noteMsg').value;

        // Cache note in localStorage
        try {
          const notes = JSON.parse(localStorage.getItem('dhrubo_cv_notes') || '[]');
          notes.push({ name, email, message, date: new Date().toISOString() });
          localStorage.setItem('dhrubo_cv_notes', JSON.stringify(notes));
        } catch (err) {
          console.warn('Storage notice:', err);
        }

        form.style.display = 'none';
        if (successBox) {
          successBox.style.display = 'block';
        }

        showToast('Message sent to Dhrubo.');
      });
    }
  }

  /* =========================================================================
     6. KEYBOARD SHORTCUTS & ADMIN ACCESS
     ========================================================================= */
  function initAdminShortcut() {
    document.addEventListener('keydown', (e) => {
      // Ctrl + Shift + A or Cmd + Shift + A
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        window.location.href = 'admin.html';
      }
    });
  }

  /* =========================================================================
     7. SMOOTH SCROLL ANCHORS
     ========================================================================= */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  /* =========================================================================
     INIT ALL
     ========================================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    renderDynamicContent();
    initTheme();
    initCvDownload();
    initContactForm();
    initAdminShortcut();
    initSmoothScroll();
    console.log('✓ Dhrubo Duti Biswas Personal CV Initialized with Dynamic Admin Store.');
  });

})();
