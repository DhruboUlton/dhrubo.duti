/**
 * DHRUBO DUTI BISWAS — ADMIN PANEL CONTROLLER
 * Full CRUD, Section Management, Real-Time Sync & JSON Export/Import
 */

(function () {
  'use strict';

  function showToast(message = 'Changes Saved & Live.') {
    const toast = document.getElementById('admToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  const AdminController = {
    store: window.PortfolioStore,
    state: {},

    init() {
      this.state = this.store.getData();
      this.bindNavigation();
      this.bindGlobalActions();
      this.renderAll();
      this.updateCounts();
    },

    bindNavigation() {
      const navBtns = document.querySelectorAll('.nav-item-btn');
      navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          navBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          const tabName = btn.getAttribute('data-tab');
          document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
          const targetPane = document.getElementById(`pane-${tabName}`);
          if (targetPane) {
            targetPane.classList.add('active');
          }
        });
      });
    },

    bindGlobalActions() {
      // Save All Global
      const saveAllBtn = document.getElementById('saveAllGlobalBtn');
      if (saveAllBtn) {
        saveAllBtn.addEventListener('click', () => {
          this.saveAll();
        });
      }

      // Reset to defaults
      const resetBtn = document.getElementById('resetDefaultsBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (confirm('Are you sure you want to reset all portfolio content back to the original verified CV defaults?')) {
            this.state = this.store.resetDefaults();
            this.renderAll();
            this.updateCounts();
            showToast('Reset back to verified CV defaults.');
          }
        });
      }

      // Export JSON
      const exportBtn = document.getElementById('exportJsonBtn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.state, null, 2));
          const dlAnchor = document.createElement('a');
          dlAnchor.setAttribute('href', dataStr);
          dlAnchor.setAttribute('download', 'dhrubo_portfolio_data.json');
          dlAnchor.click();
          showToast('Exported dhrubo_portfolio_data.json backup.');
        });
      }

      // Import JSON
      const importInput = document.getElementById('importJsonInput');
      if (importInput) {
        importInput.addEventListener('change', (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (event) => {
            try {
              const imported = JSON.parse(event.target.result);
              this.state = Object.assign({}, this.store.getData(), imported);
              this.store.saveData(this.state);
              this.renderAll();
              this.updateCounts();
              showToast('Successfully imported portfolio data.');
            } catch (err) {
              alert('Invalid JSON file format.');
            }
          };
          reader.readAsText(file);
        });
      }

      // Clear all notes
      const clearNotesBtn = document.getElementById('clearAllNotesBtn');
      if (clearNotesBtn) {
        clearNotesBtn.addEventListener('click', () => {
          if (confirm('Delete all visitor inquiries?')) {
            this.store.clearAllNotes();
            this.renderInbox();
            this.updateCounts();
            showToast('All inquiries cleared.');
          }
        });
      }
    },

    updateCounts() {
      const expBadge = document.getElementById('badgeExp');
      if (expBadge) expBadge.textContent = (this.state.experience || []).length;

      const workBadge = document.getElementById('badgeWork');
      if (workBadge) workBadge.textContent = (this.state.work || []).length;

      const skillsBadge = document.getElementById('badgeSkills');
      if (skillsBadge) skillsBadge.textContent = (this.state.skills || []).length;

      const eduBadge = document.getElementById('badgeEdu');
      if (eduBadge) eduBadge.textContent = (this.state.education || []).length;

      const certsBadge = document.getElementById('badgeCerts');
      if (certsBadge) certsBadge.textContent = (this.state.certifications || []).length;

      const awardsBadge = document.getElementById('badgeAwards');
      if (awardsBadge) awardsBadge.textContent = (this.state.awards || []).length;

      const notes = this.store.getNotes();
      const inboxBadge = document.getElementById('badgeInbox');
      if (inboxBadge) inboxBadge.textContent = notes.length;

      const dashInquiries = document.getElementById('dashInquiriesCount');
      if (dashInquiries) dashInquiries.textContent = `${notes.length} Notes`;
    },

    renderAll() {
      this.renderHero();
      this.renderProfile();
      this.renderExperience();
      this.renderWork();
      this.renderSkills();
      this.renderEducation();
      this.renderCertifications();
      this.renderAwards();
      this.renderBeyond();
      this.renderInbox();
    },

    saveAll() {
      this.saveHero(false);
      this.saveProfile(false);
      this.saveExperience(false);
      this.saveWork(false);
      this.saveSkills(false);
      this.saveEducation(false);
      this.saveCertifications(false);
      this.saveAwards(false);
      this.saveBeyond(false);
      this.store.saveData(this.state);
      this.updateCounts();
      showToast('All Sections Saved & Live.');
    },

    /* =========================================================================
       HERO
       ========================================================================= */
    renderHero() {
      const hero = this.state.hero || {};
      const heroName = document.getElementById('heroName');
      if (heroName) heroName.value = hero.name || '';
      const heroRole1 = document.getElementById('heroRole1');
      if (heroRole1) heroRole1.value = hero.role1 || '';
      const heroRole2 = document.getElementById('heroRole2');
      if (heroRole2) heroRole2.value = hero.role2 || '';
      const heroIntro = document.getElementById('heroIntro');
      if (heroIntro) heroIntro.value = hero.intro || '';

      const hLead = document.getElementById('heroHeadlineLead');
      if (hLead) hLead.value = hero.headlineLead || 'I TURN';
      const hMid = document.getElementById('heroHeadlineMid');
      if (hMid) hMid.value = hero.headlineMid || 'MARKETING';
      const hMid2 = document.getElementById('heroHeadlineMid2');
      if (hMid2) hMid2.value = hero.headlineMid2 || 'INTO';
      const hItalic = document.getElementById('heroHeadlineItalic');
      if (hItalic) hItalic.value = hero.headlineItalic || 'MEASURABLE';
      const hEnd = document.getElementById('heroHeadlineEnd');
      if (hEnd) hEnd.value = hero.headlineEnd || 'GROWTH.';

      // Metrics container
      const container = document.getElementById('heroMetricsContainer');
      if (container) {
        container.innerHTML = '';
        (hero.metrics || []).forEach((m, idx) => {
          const div = document.createElement('div');
          div.className = 'adm-form-group';
          div.innerHTML = `
            <label class="adm-label">Metric ${idx + 1} Value</label>
            <input type="text" class="adm-input hero-metric-val" value="${m.value}">
            <label class="adm-label" style="margin-top: 0.35rem;">Metric ${idx + 1} Label</label>
            <input type="text" class="adm-input hero-metric-lbl" value="${m.label}">
          `;
          container.appendChild(div);
        });
      }
    },

    saveHero(notify = true) {
      const hero = this.state.hero || {};
      hero.name = document.getElementById('heroName').value;
      hero.role1 = document.getElementById('heroRole1').value;
      hero.role2 = document.getElementById('heroRole2').value;
      hero.intro = document.getElementById('heroIntro').value;
      hero.headlineLead = document.getElementById('heroHeadlineLead').value;
      hero.headlineMid = document.getElementById('heroHeadlineMid').value;
      hero.headlineMid2 = document.getElementById('heroHeadlineMid2').value;
      hero.headlineItalic = document.getElementById('heroHeadlineItalic').value;
      hero.headlineEnd = document.getElementById('heroHeadlineEnd').value;

      const vals = document.querySelectorAll('.hero-metric-val');
      const lbls = document.querySelectorAll('.hero-metric-lbl');
      hero.metrics = [];
      vals.forEach((v, idx) => {
        hero.metrics.push({
          value: v.value,
          label: lbls[idx] ? lbls[idx].value : ''
        });
      });

      this.state.hero = hero;
      this.store.saveData(this.state);
      if (notify) showToast('Hero section saved.');
    },

    /* =========================================================================
       PROFILE & PILLARS
       ========================================================================= */
    renderProfile() {
      const p = this.state.profile || {};
      const p1 = document.getElementById('profileP1');
      if (p1) p1.value = (p.paragraphs && p.paragraphs[0]) || '';
      const p2 = document.getElementById('profileP2');
      if (p2) p2.value = (p.paragraphs && p.paragraphs[1]) || '';
      const p3 = document.getElementById('profileP3');
      if (p3) p3.value = (p.paragraphs && p.paragraphs[2]) || '';

      const container = document.getElementById('pillarsListContainer');
      if (container) {
        container.innerHTML = '';
        (p.pillars || []).forEach((pillar, idx) => {
          const item = document.createElement('div');
          item.className = 'repeatable-item';
          item.innerHTML = `
            <div class="adm-form-row">
              <div class="adm-form-group" style="max-width: 100px;">
                <label class="adm-label">Index</label>
                <input type="text" class="adm-input pillar-num" value="${pillar.number}">
              </div>
              <div class="adm-form-group">
                <label class="adm-label">Pillar Title</label>
                <input type="text" class="adm-input pillar-title" value="${pillar.title}">
              </div>
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Pillar Description</label>
              <textarea class="adm-textarea pillar-desc" rows="2">${pillar.desc}</textarea>
            </div>
          `;
          container.appendChild(item);
        });
      }
    },

    saveProfile(notify = true) {
      const p = this.state.profile || {};
      p.paragraphs = [
        document.getElementById('profileP1').value,
        document.getElementById('profileP2').value,
        document.getElementById('profileP3').value
      ];

      const nums = document.querySelectorAll('.pillar-num');
      const titles = document.querySelectorAll('.pillar-title');
      const descs = document.querySelectorAll('.pillar-desc');

      p.pillars = [];
      nums.forEach((n, idx) => {
        p.pillars.push({
          number: n.value,
          title: titles[idx] ? titles[idx].value : '',
          desc: descs[idx] ? descs[idx].value : ''
        });
      });

      this.state.profile = p;
      this.store.saveData(this.state);
      if (notify) showToast('Profile & Pillars saved.');
    },

    /* =========================================================================
       EXPERIENCE TIMELINE
       ========================================================================= */
    renderExperience() {
      const container = document.getElementById('experienceListContainer');
      if (!container) return;
      container.innerHTML = '';

      (this.state.experience || []).forEach((exp, expIdx) => {
        const item = document.createElement('div');
        item.className = 'repeatable-item';
        item.dataset.index = expIdx;

        let bulletsHtml = '';
        (exp.bullets || []).forEach((b, bIdx) => {
          bulletsHtml += `
            <div style="display: flex; gap: 0.5rem; margin-bottom: 0.35rem;">
              <input type="text" class="adm-input exp-bullet-input" value="${b}">
              <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.removeExpBullet(${expIdx}, ${bIdx})">×</button>
            </div>
          `;
        });

        item.innerHTML = `
          <div class="repeatable-item-header">
            <div class="repeatable-item-title">${exp.company || 'New Role'}</div>
            <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.deleteExperience(${expIdx})">Delete Role</button>
          </div>
          <div class="adm-form-row">
            <div class="adm-form-group">
              <label class="adm-label">Company / Organization</label>
              <input type="text" class="adm-input exp-company" value="${exp.company}">
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Role Title</label>
              <input type="text" class="adm-input exp-role" value="${exp.role}">
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Dates / Duration</label>
              <input type="text" class="adm-input exp-dates" value="${exp.dates}">
            </div>
          </div>
          <div class="adm-form-group">
            <label class="adm-label">Summary Overview</label>
            <textarea class="adm-textarea exp-desc" rows="2">${exp.desc || ''}</textarea>
          </div>
          <div class="adm-form-group">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
              <label class="adm-label">Key Responsibilities / Bullets</label>
              <button class="adm-btn adm-btn-secondary adm-btn-sm" onclick="window.AdminController.addExpBullet(${expIdx})">+ Add Bullet</button>
            </div>
            <div class="exp-bullets-wrapper" id="expBullets_${expIdx}">
              ${bulletsHtml}
            </div>
          </div>
        `;
        container.appendChild(item);
      });
    },

    addNewExperience() {
      this.state.experience = this.state.experience || [];
      const newIdx = String(this.state.experience.length + 1).padStart(2, '0');
      this.state.experience.unshift({
        id: `exp-${Date.now()}`,
        index: newIdx,
        company: "New Organization",
        role: "Strategic Role Title",
        dates: "2026 – Present",
        desc: "Overview of responsibilities and scope.",
        bullets: [
          "Executed core growth workflows and strategy.",
          "Delivered measurable performance improvements."
        ]
      });
      this.renderExperience();
      this.updateCounts();
      showToast('Added new experience entry. Remember to click Save.');
    },

    deleteExperience(index) {
      if (confirm('Delete this career role?')) {
        this.state.experience.splice(index, 1);
        this.renderExperience();
        this.updateCounts();
        showToast('Role removed.');
      }
    },

    addExpBullet(expIdx) {
      this.collectExperienceForm();
      this.state.experience[expIdx].bullets.push("New accomplishment or verified responsibility.");
      this.renderExperience();
    },

    removeExpBullet(expIdx, bIdx) {
      this.collectExperienceForm();
      this.state.experience[expIdx].bullets.splice(bIdx, 1);
      this.renderExperience();
    },

    collectExperienceForm() {
      const items = document.querySelectorAll('#experienceListContainer .repeatable-item');
      items.forEach((item, idx) => {
        if (!this.state.experience[idx]) return;
        this.state.experience[idx].company = item.querySelector('.exp-company').value;
        this.state.experience[idx].role = item.querySelector('.exp-role').value;
        this.state.experience[idx].dates = item.querySelector('.exp-dates').value;
        this.state.experience[idx].desc = item.querySelector('.exp-desc').value;

        const bulletInputs = item.querySelectorAll('.exp-bullet-input');
        const bullets = [];
        bulletInputs.forEach(b => {
          if (b.value.trim()) bullets.push(b.value.trim());
        });
        this.state.experience[idx].bullets = bullets;
      });
    },

    saveExperience(notify = true) {
      this.collectExperienceForm();
      this.store.saveData(this.state);
      this.updateCounts();
      if (notify) showToast('Experience Timeline Saved.');
    },

    /* =========================================================================
       SELECTED WORK / PROJECTS
       ========================================================================= */
    renderWork() {
      const container = document.getElementById('workListContainer');
      if (!container) return;
      container.innerHTML = '';

      (this.state.work || []).forEach((proj, pIdx) => {
        const item = document.createElement('div');
        item.className = 'repeatable-item';
        item.dataset.index = pIdx;

        let metricsHtml = '';
        (proj.metrics || []).forEach((m, mIdx) => {
          metricsHtml += `
            <div style="display: flex; gap: 0.5rem; margin-bottom: 0.35rem; align-items: center;">
              <input type="text" class="adm-input proj-metric-val" placeholder="Value (e.g. 308)" value="${m.val}" style="max-width: 140px;">
              <input type="text" class="adm-input proj-metric-lbl" placeholder="Label (e.g. Orders)" value="${m.label}">
              <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.removeProjMetric(${pIdx}, ${mIdx})">×</button>
            </div>
          `;
        });

        item.innerHTML = `
          <div class="repeatable-item-header">
            <div class="repeatable-item-title">${proj.title || 'New Project'}</div>
            <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.deleteProject(${pIdx})">Delete Project</button>
          </div>
          <div class="adm-form-row">
            <div class="adm-form-group">
              <label class="adm-label">Project Title</label>
              <input type="text" class="adm-input proj-title" value="${proj.title}">
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Category / Tag</label>
              <input type="text" class="adm-input proj-tag" value="${proj.tag}">
            </div>
          </div>
          <div class="adm-form-group">
            <label class="adm-label">Project Description</label>
            <textarea class="adm-textarea proj-desc" rows="2">${proj.desc || ''}</textarea>
          </div>
          <div class="adm-form-group">
            <label class="adm-label">Execution Scope (Optional)</label>
            <input type="text" class="adm-input proj-scope" value="${proj.scope || ''}">
          </div>
          <div class="adm-form-group">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
              <label class="adm-label">Verified Metric Badges</label>
              <button class="adm-btn adm-btn-secondary adm-btn-sm" onclick="window.AdminController.addProjMetric(${pIdx})">+ Add Metric</button>
            </div>
            <div>${metricsHtml}</div>
          </div>
        `;
        container.appendChild(item);
      });
    },

    addNewProject() {
      this.state.work = this.state.work || [];
      this.state.work.unshift({
        id: `work-${Date.now()}`,
        title: "NEW BRAND / CLIENT",
        tag: "Paid Advertising · Strategy",
        desc: "Direct response campaign and conversion rate optimization project description.",
        scope: "Campaign restructuring, creative sprints, conversion tracking.",
        featured: false,
        metrics: [
          { val: "3.4x", label: "ROAS" },
          { val: "30 Days", label: "Timeframe" }
        ]
      });
      this.renderWork();
      this.updateCounts();
      showToast('Added project. Remember to click Save.');
    },

    deleteProject(index) {
      if (confirm('Delete this project?')) {
        this.state.work.splice(index, 1);
        this.renderWork();
        this.updateCounts();
        showToast('Project removed.');
      }
    },

    addProjMetric(pIdx) {
      this.collectWorkForm();
      this.state.work[pIdx].metrics.push({ val: "100+", label: "Metric" });
      this.renderWork();
    },

    removeProjMetric(pIdx, mIdx) {
      this.collectWorkForm();
      this.state.work[pIdx].metrics.splice(mIdx, 1);
      this.renderWork();
    },

    collectWorkForm() {
      const items = document.querySelectorAll('#workListContainer .repeatable-item');
      items.forEach((item, idx) => {
        if (!this.state.work[idx]) return;
        this.state.work[idx].title = item.querySelector('.proj-title').value;
        this.state.work[idx].tag = item.querySelector('.proj-tag').value;
        this.state.work[idx].desc = item.querySelector('.proj-desc').value;
        this.state.work[idx].scope = item.querySelector('.proj-scope').value;

        const valInputs = item.querySelectorAll('.proj-metric-val');
        const lblInputs = item.querySelectorAll('.proj-metric-lbl');
        const metrics = [];
        valInputs.forEach((v, mIdx) => {
          if (v.value.trim()) {
            metrics.push({
              val: v.value.trim(),
              label: lblInputs[mIdx] ? lblInputs[mIdx].value.trim() : ''
            });
          }
        });
        this.state.work[idx].metrics = metrics;
      });
    },

    saveWork(notify = true) {
      this.collectWorkForm();
      this.store.saveData(this.state);
      this.updateCounts();
      if (notify) showToast('Selected Work Saved.');
    },

    /* =========================================================================
       SKILLS & EXPERTISE
       ========================================================================= */
    renderSkills() {
      const container = document.getElementById('skillsListContainer');
      if (!container) return;
      container.innerHTML = '';

      (this.state.skills || []).forEach((cat, cIdx) => {
        const item = document.createElement('div');
        item.className = 'repeatable-item';

        let tagsHtml = '';
        (cat.tags || []).forEach((tag, tIdx) => {
          tagsHtml += `
            <span class="tag-pill">
              ${tag}
              <span class="tag-pill-remove" onclick="window.AdminController.removeSkillTag(${cIdx}, ${tIdx})">×</span>
            </span>
          `;
        });

        item.innerHTML = `
          <div class="repeatable-item-header">
            <div class="repeatable-item-title">${cat.title || 'Skill Category'}</div>
            <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.deleteSkillCategory(${cIdx})">Delete Category</button>
          </div>
          <div class="adm-form-row">
            <div class="adm-form-group">
              <label class="adm-label">Category Title</label>
              <input type="text" class="adm-input skill-cat-title" value="${cat.title}">
            </div>
            <div class="adm-form-group" style="max-width: 140px;">
              <label class="adm-label">Code Identifier</label>
              <input type="text" class="adm-input skill-cat-code" value="${cat.code}">
            </div>
          </div>
          <div class="adm-form-group">
            <label class="adm-label">Active Competencies / Tags</label>
            <div class="tag-editor-box">
              ${tagsHtml}
            </div>
            <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
              <input type="text" id="newTagInput_${cIdx}" class="adm-input" placeholder="Type new skill and press Add...">
              <button class="adm-btn adm-btn-secondary" onclick="window.AdminController.addSkillTag(${cIdx})">+ Add Skill</button>
            </div>
          </div>
        `;
        container.appendChild(item);
      });
    },

    addNewSkillCategory() {
      this.state.skills = this.state.skills || [];
      const codeNum = String(this.state.skills.length + 1).padStart(2, '0');
      this.state.skills.push({
        id: `cat-${Date.now()}`,
        code: `SKILL-${codeNum}`,
        title: "New Competency Domain",
        tags: ["Core Skill 1", "Core Skill 2", "Core Skill 3"]
      });
      this.renderSkills();
      this.updateCounts();
      showToast('Added skill category.');
    },

    deleteSkillCategory(index) {
      if (confirm('Delete this skill category?')) {
        this.state.skills.splice(index, 1);
        this.renderSkills();
        this.updateCounts();
        showToast('Category removed.');
      }
    },

    addSkillTag(cIdx) {
      const input = document.getElementById(`newTagInput_${cIdx}`);
      if (!input || !input.value.trim()) return;
      this.collectSkillsForm();
      this.state.skills[cIdx].tags.push(input.value.trim());
      this.renderSkills();
    },

    removeSkillTag(cIdx, tIdx) {
      this.collectSkillsForm();
      this.state.skills[cIdx].tags.splice(tIdx, 1);
      this.renderSkills();
    },

    collectSkillsForm() {
      const items = document.querySelectorAll('#skillsListContainer .repeatable-item');
      items.forEach((item, idx) => {
        if (!this.state.skills[idx]) return;
        this.state.skills[idx].title = item.querySelector('.skill-cat-title').value;
        this.state.skills[idx].code = item.querySelector('.skill-cat-code').value;
      });
    },

    saveSkills(notify = true) {
      this.collectSkillsForm();
      this.store.saveData(this.state);
      this.updateCounts();
      if (notify) showToast('Skills & Expertise Saved.');
    },

    /* =========================================================================
       EDUCATION
       ========================================================================= */
    renderEducation() {
      const container = document.getElementById('educationListContainer');
      if (!container) return;
      container.innerHTML = '';

      (this.state.education || []).forEach((edu, eIdx) => {
        const item = document.createElement('div');
        item.className = 'repeatable-item';
        item.innerHTML = `
          <div class="repeatable-item-header">
            <div class="repeatable-item-title">${edu.degree || 'Degree'}</div>
            <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.deleteEducation(${eIdx})">Delete Degree</button>
          </div>
          <div class="adm-form-row">
            <div class="adm-form-group">
              <label class="adm-label">Degree / Qualification</label>
              <input type="text" class="adm-input edu-degree" value="${edu.degree}">
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Institution Name</label>
              <input type="text" class="adm-input edu-inst" value="${edu.institution}">
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Duration / Years</label>
              <input type="text" class="adm-input edu-duration" value="${edu.duration}">
            </div>
          </div>
          <div class="adm-form-group">
            <label class="adm-label">Academic Details</label>
            <textarea class="adm-textarea edu-details" rows="2">${edu.details || ''}</textarea>
          </div>
        `;
        container.appendChild(item);
      });
    },

    addNewEducation() {
      this.state.education = this.state.education || [];
      this.state.education.push({
        id: `edu-${Date.now()}`,
        degree: "New Degree / Diploma",
        institution: "Academic Institution Name",
        duration: "2026 – 2028",
        details: "Focus area, core courses, and academic foundation."
      });
      this.renderEducation();
      this.updateCounts();
      showToast('Added education entry.');
    },

    deleteEducation(index) {
      if (confirm('Delete this degree entry?')) {
        this.state.education.splice(index, 1);
        this.renderEducation();
        this.updateCounts();
        showToast('Education removed.');
      }
    },

    collectEducationForm() {
      const items = document.querySelectorAll('#educationListContainer .repeatable-item');
      items.forEach((item, idx) => {
        if (!this.state.education[idx]) return;
        this.state.education[idx].degree = item.querySelector('.edu-degree').value;
        this.state.education[idx].institution = item.querySelector('.edu-inst').value;
        this.state.education[idx].duration = item.querySelector('.edu-duration').value;
        this.state.education[idx].details = item.querySelector('.edu-details').value;
      });
    },

    saveEducation(notify = true) {
      this.collectEducationForm();
      this.store.saveData(this.state);
      this.updateCounts();
      if (notify) showToast('Education Saved.');
    },

    /* =========================================================================
       CERTIFICATIONS
       ========================================================================= */
    renderCertifications() {
      const container = document.getElementById('certsListContainer');
      if (!container) return;
      container.innerHTML = '';

      (this.state.certifications || []).forEach((c, cIdx) => {
        const item = document.createElement('div');
        item.className = 'repeatable-item';
        item.innerHTML = `
          <div class="repeatable-item-header">
            <div class="repeatable-item-title">${c.title || 'Certification'}</div>
            <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.deleteCertification(${cIdx})">Delete</button>
          </div>
          <div class="adm-form-row">
            <div class="adm-form-group">
              <label class="adm-label">Certification Title</label>
              <input type="text" class="adm-input cert-title" value="${c.title}">
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Issuer / Platform</label>
              <input type="text" class="adm-input cert-issuer" value="${c.issuer}">
            </div>
          </div>
        `;
        container.appendChild(item);
      });
    },

    addNewCertification() {
      this.state.certifications = this.state.certifications || [];
      this.state.certifications.push({
        id: `cert-${Date.now()}`,
        title: "New Industry Certification",
        issuer: "Issuing Organization | Platform"
      });
      this.renderCertifications();
      this.updateCounts();
      showToast('Added certification.');
    },

    deleteCertification(index) {
      this.state.certifications.splice(index, 1);
      this.renderCertifications();
      this.updateCounts();
      showToast('Certification removed.');
    },

    collectCertificationsForm() {
      const items = document.querySelectorAll('#certsListContainer .repeatable-item');
      items.forEach((item, idx) => {
        if (!this.state.certifications[idx]) return;
        this.state.certifications[idx].title = item.querySelector('.cert-title').value;
        this.state.certifications[idx].issuer = item.querySelector('.cert-issuer').value;
      });
    },

    saveCertifications(notify = true) {
      this.collectCertificationsForm();
      this.store.saveData(this.state);
      this.updateCounts();
      if (notify) showToast('Certifications Saved.');
    },

    /* =========================================================================
       AWARDS
       ========================================================================= */
    renderAwards() {
      const container = document.getElementById('awardsListContainer');
      if (!container) return;
      container.innerHTML = '';

      (this.state.awards || []).forEach((aw, aIdx) => {
        const item = document.createElement('div');
        item.className = 'repeatable-item';
        item.innerHTML = `
          <div class="repeatable-item-header">
            <div class="repeatable-item-title">${aw.title || 'Award Title'}</div>
            <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.deleteAward(${aIdx})">Delete</button>
          </div>
          <div class="adm-form-row">
            <div class="adm-form-group">
              <label class="adm-label">Award / Rank (e.g. Champion)</label>
              <input type="text" class="adm-input award-title" value="${aw.title}">
            </div>
            <div class="adm-form-group">
              <label class="adm-label">Competition / Event Name</label>
              <input type="text" class="adm-input award-event" value="${aw.event}">
            </div>
          </div>
          <div class="adm-form-group">
            <label class="adm-label">Description / Recognition Scope</label>
            <textarea class="adm-textarea award-desc" rows="2">${aw.desc || ''}</textarea>
          </div>
        `;
        container.appendChild(item);
      });
    },

    addNewAward() {
      this.state.awards = this.state.awards || [];
      this.state.awards.push({
        id: `award-${Date.now()}`,
        title: "Winner / Top Finalist",
        event: "Competition Name",
        desc: "Context of the award, performance, and key achievement."
      });
      this.renderAwards();
      this.updateCounts();
      showToast('Added award.');
    },

    deleteAward(index) {
      this.state.awards.splice(index, 1);
      this.renderAwards();
      this.updateCounts();
      showToast('Award removed.');
    },

    collectAwardsForm() {
      const items = document.querySelectorAll('#awardsListContainer .repeatable-item');
      items.forEach((item, idx) => {
        if (!this.state.awards[idx]) return;
        this.state.awards[idx].title = item.querySelector('.award-title').value;
        this.state.awards[idx].event = item.querySelector('.award-event').value;
        this.state.awards[idx].desc = item.querySelector('.award-desc').value;
      });
    },

    saveAwards(notify = true) {
      this.collectAwardsForm();
      this.store.saveData(this.state);
      this.updateCounts();
      if (notify) showToast('Awards Saved.');
    },

    /* =========================================================================
       BEYOND MARKETING
       ========================================================================= */
    renderBeyond() {
      const b = this.state.beyond || {};
      const photoEl = document.getElementById('beyondPhotography');
      if (photoEl) photoEl.value = b.photography || '';

      const lNote = document.getElementById('langNote');
      if (lNote) lNote.value = b.languageNote || '';

      if (b.languages && b.languages[0]) {
        document.getElementById('lang1').value = b.languages[0].language;
        document.getElementById('langLevel1').value = b.languages[0].level;
      }
      if (b.languages && b.languages[1]) {
        document.getElementById('lang2').value = b.languages[1].language;
        document.getElementById('langLevel2').value = b.languages[1].level;
      }

      const resContainer = document.getElementById('researchContainer');
      if (resContainer) {
        resContainer.innerHTML = '';
        (b.researchInterests || []).forEach((r, idx) => {
          const div = document.createElement('div');
          div.className = 'adm-form-group';
          div.innerHTML = `
            <label class="adm-label">Research Topic ${idx + 1}</label>
            <input type="text" class="adm-input research-topic" value="${r.topic}">
            <label class="adm-label" style="margin-top: 0.35rem;">Focus Area</label>
            <input type="text" class="adm-input research-focus" value="${r.focus}">
          `;
          resContainer.appendChild(div);
        });
      }
    },

    saveBeyond(notify = true) {
      const b = this.state.beyond || {};
      b.photography = document.getElementById('beyondPhotography').value;
      b.languageNote = document.getElementById('langNote').value;
      b.languages = [
        {
          language: document.getElementById('lang1').value,
          level: document.getElementById('langLevel1').value
        },
        {
          language: document.getElementById('lang2').value,
          level: document.getElementById('langLevel2').value
        }
      ];

      const topics = document.querySelectorAll('.research-topic');
      const focuses = document.querySelectorAll('.research-focus');
      b.researchInterests = [];
      topics.forEach((t, idx) => {
        b.researchInterests.push({
          topic: t.value,
          focus: focuses[idx] ? focuses[idx].value : ''
        });
      });

      this.state.beyond = b;
      this.store.saveData(this.state);
      if (notify) showToast('Beyond Marketing Saved.');
    },

    /* =========================================================================
       INBOX / MESSAGES
       ========================================================================= */
    renderInbox() {
      const container = document.getElementById('inboxListContainer');
      if (!container) return;
      container.innerHTML = '';

      const notes = this.store.getNotes();
      if (!notes.length) {
        container.innerHTML = `
          <div class="adm-card" style="text-align: center; padding: 3rem;">
            <div style="font-size: 1.125rem; font-weight: 700; color: var(--admin-text-primary); margin-bottom: 0.25rem;">No Inquiries Yet</div>
            <p style="font-size: 0.875rem; color: var(--admin-text-muted);">When visitors or recruiters submit notes through your contact form, they will appear here instantly.</p>
          </div>
        `;
        return;
      }

      notes.forEach((note, idx) => {
        const dateStr = note.date ? new Date(note.date).toLocaleString() : 'Recent';
        const card = document.createElement('div');
        card.className = 'repeatable-item';
        card.innerHTML = `
          <div class="repeatable-item-header">
            <div>
              <div class="repeatable-item-title">${note.name || 'Anonymous Contact'}</div>
              <a href="mailto:${note.email}" style="font-size: 0.8125rem; color: var(--admin-accent); text-decoration: none;">${note.email}</a>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span style="font-family: var(--font-mono); font-size: 0.6875rem; color: var(--admin-text-muted);">${dateStr}</span>
              <button class="adm-btn adm-btn-danger adm-btn-sm" onclick="window.AdminController.deleteNote(${idx})">Delete</button>
            </div>
          </div>
          <div style="background: var(--admin-surface-subtle); padding: 1rem; border-radius: var(--radius-sm); font-size: 0.9375rem; line-height: 1.6; white-space: pre-wrap;">
${note.message}
          </div>
        `;
        container.appendChild(card);
      });
    },

    deleteNote(idx) {
      this.store.deleteNote(idx);
      this.renderInbox();
      this.updateCounts();
      showToast('Note deleted.');
    }
  };

  window.AdminController = AdminController;

  document.addEventListener('DOMContentLoaded', () => {
    AdminController.init();
  });

})();
