(function () {
  'use strict';

  const state = {
    riskMode: 'inherent', // 'inherent' | 'residual'
    selectedHeatmapCell: null, // { likelihood: number, impact: number } | null
    pillarFilter: 'all', // 'all' | number
    regFilter: 'all', // 'all' | string
    resultFilter: 'all', // 'all' | 'Effective' | 'Deficiency Found' | 'Remediation In Progress'
    searchQuery: '',
    selectedControlId: null,
    activeAnnexTab: 'forensic', // 'forensic' | 'outsourcing' | 'ai' | 'ohb'
    outsourcingClassFilter: 'all',
    outsourcingRiskFilter: 'all',
    aiClassFilter: 'all',
    aiStatusFilter: 'all'
  };

  let DATA = null;
  let DEEPDIVES = null;
  let PILLAR_BY_ID = new Map();
  let CONTROL_IDS_SET = new Set();

  /* =========================================================
     UTILITIES
     ========================================================= */
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function getRating(control, mode) {
    const rating = control && control[mode];
    const likelihood = rating && Number(rating.likelihood) ? Number(rating.likelihood) : 1;
    const impact = rating && Number(rating.impact) ? Number(rating.impact) : 1;
    return {
      likelihood: Math.min(5, Math.max(1, likelihood)),
      impact: Math.min(5, Math.max(1, impact)),
      score: Math.min(5, Math.max(1, likelihood)) * Math.min(5, Math.max(1, impact))
    };
  }

  function getSeverityClass(score) {
    if (score <= 5) return 'sev-low';
    if (score <= 10) return 'sev-medium';
    if (score <= 15) return 'sev-high';
    return 'sev-critical';
  }

  function getSeverityLabel(score) {
    if (score <= 5) return 'Low';
    if (score <= 10) return 'Moderate';
    if (score <= 15) return 'High';
    return 'Critical';
  }

  function getResultClass(result) {
    const norm = String(result || '').toLowerCase();
    if (norm.includes('deficien')) return 'is-deficiency';
    if (norm.includes('remediation') || norm.includes('progress')) return 'is-remediation';
    return 'is-effective';
  }

  function getLineStatusClass(status) {
    const norm = String(status || '').toLowerCase();
    if (
      norm.includes('gap') ||
      norm.includes('deficien') ||
      norm.includes('not established') ||
      norm.includes('absent') ||
      norm.includes('critical')
    ) {
      return 'status-deficiency';
    }
    if (
      norm.includes('progress') ||
      norm.includes('developing') ||
      norm.includes('transition') ||
      norm.includes('partial') ||
      norm.includes('building') ||
      norm.includes('emerging') ||
      norm.includes('remediation')
    ) {
      return 'status-remediation';
    }
    if (
      norm.includes('established') ||
      norm.includes('operational') ||
      norm.includes('effective') ||
      norm.includes('active') ||
      norm.includes('mature')
    ) {
      return 'status-effective';
    }
    return '';
  }

  function getPillar(pillarId) {
    return PILLAR_BY_ID.get(Number(pillarId)) || null;
  }

  function formatAnchorTags(anchor) {
    if (Array.isArray(anchor)) {
      return anchor.map(item => `<span class="reg-tag">${escapeHtml(item)}</span>`).join('');
    }
    const text = String(anchor || '').trim();
    if (!text) return '';
    const parts = text.split(/[·|;,/]+/).map(s => s.trim()).filter(Boolean);
    if (parts.length > 1) {
      return parts.map(item => `<span class="reg-tag">${escapeHtml(item)}</span>`).join('');
    }
    return `<span class="reg-tag">${escapeHtml(text)}</span>`;
  }

  /* =========================================================
     FILTERING LOGIC
     ========================================================= */
  function getFilteredControls() {
    const controls = safeArray(DATA && DATA.controls);
    const query = state.searchQuery.trim().toLowerCase();

    return controls.filter(control => {
      if (state.pillarFilter !== 'all' && Number(control.pillarId) !== Number(state.pillarFilter)) {
        return false;
      }

      if (state.regFilter !== 'all') {
        const regs = safeArray(control.regulations);
        if (!regs.includes(state.regFilter)) {
          return false;
        }
      }

      if (state.resultFilter !== 'all' && control.testResult !== state.resultFilter) {
        return false;
      }

      if (state.selectedHeatmapCell) {
        const rating = getRating(control, state.riskMode);
        if (
          rating.likelihood !== state.selectedHeatmapCell.likelihood ||
          rating.impact !== state.selectedHeatmapCell.impact
        ) {
          return false;
        }
      }

      if (query) {
        const pillar = getPillar(control.pillarId);
        const haystack = [
          control.id,
          control.title,
          control.processArea,
          control.ownerRole,
          control.lineOfDefense,
          control.controlType,
          control.automation,
          control.testResult,
          control.riskStatement,
          control.controlActivity,
          control.findingNote,
          control.specialistCommentary,
          safeArray(control.regulations).join(' '),
          control.remediation && control.remediation.action,
          control.remediation && control.remediation.owner,
          pillar && pillar.code,
          pillar && pillar.name,
          pillar && pillar.deTerm
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }

  function hasActiveFilters() {
    return (
      state.pillarFilter !== 'all' ||
      state.regFilter !== 'all' ||
      state.resultFilter !== 'all' ||
      state.selectedHeatmapCell !== null ||
      state.searchQuery.trim() !== ''
    );
  }

  /* =========================================================
     SECTION RENDERERS
     ========================================================= */
  function renderDossierHeader() {
    const profile = (DATA && DATA.profile) || {};
    const company = (DATA && DATA.company) || {};

    const navName = document.getElementById('navCandidateName');
    if (navName && profile.name) navName.textContent = profile.name;

    const navLinkedin = document.getElementById('navLinkedinLink');
    const footerLinkedin = document.getElementById('footerLinkedinLink');
    if (profile.linkedin) {
      if (navLinkedin) navLinkedin.href = profile.linkedin;
      if (footerLinkedin) footerLinkedin.href = profile.linkedin;
    }

    const navEmail = document.getElementById('navEmailLink');
    const footerEmail = document.getElementById('footerEmailLink');
    if (profile.email) {
      const mailHref = 'mailto:' + profile.email;
      if (navEmail) navEmail.href = mailHref;
      if (footerEmail) {
        footerEmail.href = mailHref;
        footerEmail.textContent = profile.email;
      }
    }

    const periodEl = document.getElementById('dossierAuditPeriod');
    if (periodEl) periodEl.textContent = company.auditPeriod || 'FY 2026';

    const nameEl = document.getElementById('candidateName');
    if (nameEl) nameEl.textContent = profile.name || 'Felipe Martins Gama';

    const headlineEl = document.getElementById('candidateHeadline');
    if (headlineEl) headlineEl.textContent = profile.headline || '';

    const summaryEl = document.getElementById('candidateSummary');
    if (summaryEl) summaryEl.textContent = profile.summary || '';

    const citizenshipEl = document.getElementById('candidateCitizenship');
    if (citizenshipEl) citizenshipEl.textContent = profile.citizenship || '';

    const locationEl = document.getElementById('candidateLocation');
    if (locationEl) locationEl.textContent = profile.locationStatus || '';

    const languagesEl = document.getElementById('candidateLanguages');
    if (languagesEl) languagesEl.textContent = profile.languages || '';

    const contactEl = document.getElementById('candidateContact');
    if (contactEl) {
      const links = [];
      if (profile.email) {
        links.push(
          `<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`
        );
      }
      if (profile.linkedin) {
        links.push(
          `<a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>`
        );
      }
      contactEl.innerHTML = `<div class="contact-links">${links.join('')}</div>`;
    }

    const noteEl = document.getElementById('portfolioNote');
    if (noteEl) noteEl.textContent = profile.portfolioNote || '';

    const footerBrand = document.getElementById('footerCandidateLine');
    if (footerBrand && profile.name) {
      footerBrand.textContent = `${profile.name} · Operational GRC, Internal Controls (IKS) & Regulatory Readiness`;
    }

    const footerDisclaimer = document.getElementById('footerDisclaimer');
    if (footerDisclaimer) {
      footerDisclaimer.textContent = profile.portfolioNote || company.scopeNote || '';
    }
  }

  function renderCompanySnapshot() {
    const company = (DATA && DATA.company) || {};

    const scopeNoteEl = document.getElementById('companyScopeNote');
    if (scopeNoteEl) scopeNoteEl.textContent = company.scopeNote || '';

    const titleEl = document.getElementById('companyNameTitle');
    if (titleEl) titleEl.textContent = company.name || 'Illustrative Mittelstand Entity';

    const legalTagEl = document.getElementById('companyLegalTag');
    if (legalTagEl) legalTagEl.textContent = 'Mittelstand Profile';

    const specBody = document.getElementById('companySpecBody');
    if (specBody) {
      const rows = [
        ['Legal Entity', company.name || '—'],
        ['Legal Form', company.legalForm || '—'],
        ['Headquarters', company.hq || '—'],
        ['Sector', company.sector || '—'],
        ['Annual Revenue', company.revenue || '—'],
        ['Workforce', company.employees || '—'],
        ['Ownership', company.ownership || '—'],
        ['Captive Subsidiary', company.subsidiary || '—'],
        ['Audit Review Period', company.auditPeriod || '—']
      ];

      specBody.innerHTML = rows
        .map(
          ([label, value]) => `
            <tr>
              <th scope="row">${escapeHtml(label)}</th>
              <td class="tabular">${escapeHtml(value)}</td>
            </tr>
          `
        )
        .join('');
    }

    const metricsGrid = document.getElementById('companyMetricsGrid');
    if (metricsGrid) {
      const metrics = safeArray(company.keyMetrics);
      metricsGrid.innerHTML = metrics
        .map(
          metric => `
            <div class="metric-cell">
              <div class="metric-label">${escapeHtml(metric.label)}</div>
              <div class="metric-value">${escapeHtml(metric.value)}</div>
              <div class="metric-context">${escapeHtml(metric.context)}</div>
            </div>
          `
        )
        .join('');
    }

    const threeLinesBody = document.getElementById('threeLinesBody');
    if (threeLinesBody) {
      const lines = safeArray(company.threeLines);
      threeLinesBody.innerHTML = lines
        .map(item => {
          const rawStatus = String(item.status || '');
          const splitIdx = rawStatus.indexOf(' — ');
          const leadLabel = splitIdx > -1 ? rawStatus.slice(0, splitIdx) : rawStatus;
          const detailText = splitIdx > -1 ? rawStatus.slice(splitIdx + 3) : '';
          const statusCls = getLineStatusClass(leadLabel);
          return `
            <tr>
              <td><span class="lod-badge">${escapeHtml(item.line)}</span></td>
              <td>${escapeHtml(item.role)}</td>
              <td>${escapeHtml(item.owner)}</td>
              <td>
                <span class="status-text-pill ${statusCls}">${escapeHtml(leadLabel)}</span>
                ${detailText ? `<p class="status-detail-text">${escapeHtml(detailText)}</p>` : ''}
              </td>
            </tr>
          `;
        })
        .join('');
    }
  }

  function renderPillarStrip() {
    const strip = document.getElementById('pillarStrip');
    const brief = document.getElementById('pillarBrief');
    const clearBtn = document.getElementById('clearPillarBtn');
    const pillars = safeArray(DATA && DATA.pillars);
    const controls = safeArray(DATA && DATA.controls);

    if (!strip) return;

    strip.innerHTML = pillars
      .map(pillar => {
        const pillarControls = controls.filter(c => Number(c.pillarId) === Number(pillar.id));
        const isActive = state.pillarFilter !== 'all' && Number(state.pillarFilter) === Number(pillar.id);
        const maturity = Math.min(5, Math.max(0, Number(pillar.maturity) || 0));
        const segments = Array.from({ length: 5 }, (_, idx) =>
          `<span class="maturity-seg ${idx < maturity ? 'filled' : ''}"></span>`
        ).join('');

        return `
          <button
            type="button"
            class="pillar-cell ${isActive ? 'active' : ''}"
            data-pillar-id="${escapeHtml(pillar.id)}"
            aria-pressed="${isActive ? 'true' : 'false'}"
          >
            <div class="pillar-cell-top">
              <span class="pillar-code">${escapeHtml(pillar.code)}</span>
              <span class="pillar-control-count">${pillarControls.length} ${pillarControls.length === 1 ? 'control' : 'controls'}</span>
            </div>
            <div class="pillar-name">${escapeHtml(pillar.name)}</div>
            <div class="pillar-de">${escapeHtml(pillar.deTerm)}</div>
            <div class="maturity-row">
              <div class="maturity-bars" aria-hidden="true">${segments}</div>
              <span class="maturity-val">Maturity ${maturity}/5</span>
            </div>
          </button>
        `;
      })
      .join('');

    strip.querySelectorAll('.pillar-cell').forEach(btn => {
      btn.addEventListener('click', () => {
        const clickedId = Number(btn.dataset.pillarId);
        state.pillarFilter = Number(state.pillarFilter) === clickedId ? 'all' : clickedId;
        syncFilterInputs();
        updateAllViews();
      });
    });

    const selectedPillar = state.pillarFilter !== 'all' ? getPillar(state.pillarFilter) : null;
    if (clearBtn) {
      clearBtn.hidden = !selectedPillar;
    }

    if (brief) {
      if (!selectedPillar) {
        brief.hidden = true;
        brief.innerHTML = '';
      } else {
        brief.hidden = false;
        const regTags = safeArray(selectedPillar.regulations)
          .map(reg => `<span class="reg-tag">${escapeHtml(reg)}</span>`)
          .join('');
        brief.innerHTML = `
          <div>
            <h4 class="pillar-brief-title">${escapeHtml(selectedPillar.code)} — ${escapeHtml(selectedPillar.name)}</h4>
            <div class="pillar-brief-de">${escapeHtml(selectedPillar.deTerm)}</div>
            <p>${escapeHtml(selectedPillar.summary)}</p>
            <div class="tag-list" style="margin-top:10px;">${regTags}</div>
          </div>
          <div class="pillar-anchor-box">
            <div class="pillar-anchor-label">Practitioner Anchor (Verified Experience)</div>
            <p>${escapeHtml(selectedPillar.felipeAnchor)}</p>
          </div>
        `;
      }
    }
  }

  function renderHeatmapAndSummary() {
    const controls = safeArray(DATA && DATA.controls);
    const mode = state.riskMode;

    // 1. Delta KPIs across all controls
    const deltaStrip = document.getElementById('riskDeltaStrip');
    if (deltaStrip) {
      const total = controls.length || 1;
      const sumInherent = controls.reduce((acc, c) => acc + getRating(c, 'inherent').score, 0);
      const sumResidual = controls.reduce((acc, c) => acc + getRating(c, 'residual').score, 0);
      const avgInherent = (sumInherent / total).toFixed(1);
      const avgResidual = (sumResidual / total).toFixed(1);
      const reductionPct = sumInherent > 0 ? Math.round(((sumInherent - sumResidual) / sumInherent) * 100) : 0;
      const highCritInherent = controls.filter(c => getRating(c, 'inherent').score >= 12).length;
      const highCritResidual = controls.filter(c => getRating(c, 'residual').score >= 12).length;

      deltaStrip.innerHTML = `
        <div class="delta-kpi">
          <div class="delta-kpi-label">Mean Inherent</div>
          <div class="delta-kpi-value">${avgInherent} / 25</div>
        </div>
        <div class="delta-kpi">
          <div class="delta-kpi-label">Mean Residual</div>
          <div class="delta-kpi-value">${avgResidual} / 25</div>
        </div>
        <div class="delta-kpi">
          <div class="delta-kpi-label">Net Risk Reduction</div>
          <div class="delta-kpi-value positive">-${reductionPct}%</div>
        </div>
        <div class="delta-kpi">
          <div class="delta-kpi-label">High / Critical (≥12)</div>
          <div class="delta-kpi-value">${highCritInherent} → ${highCritResidual}</div>
        </div>
      `;
    }

    // 2. Build 5x5 grid counts for active mode
    const cellMap = new Map();
    controls.forEach(c => {
      const r = getRating(c, mode);
      const key = `${r.likelihood}-${r.impact}`;
      if (!cellMap.has(key)) cellMap.set(key, []);
      cellMap.get(key).push(c);
    });

    const grid = document.getElementById('heatmapGrid');
    if (grid) {
      const cellsHtml = [];

      // Rows: Likelihood 5 down to 1
      for (let likelihood = 5; likelihood >= 1; likelihood -= 1) {
        cellsHtml.push(`<div class="hm-axis-tick" aria-hidden="true">L${likelihood}</div>`);

        for (let impact = 1; impact <= 5; impact += 1) {
          const score = likelihood * impact;
          const sevClass = getSeverityClass(score);
          const list = cellMap.get(`${likelihood}-${impact}`) || [];
          const count = list.length;
          const isSelected =
            state.selectedHeatmapCell !== null &&
            state.selectedHeatmapCell.likelihood === likelihood &&
            state.selectedHeatmapCell.impact === impact;

          const ariaLabel = `${mode === 'inherent' ? 'Inherent' : 'Residual'} risk Likelihood ${likelihood}, Impact ${impact}, score ${score}, ${count} ${count === 1 ? 'control' : 'controls'}`;

          cellsHtml.push(`
            <button
              type="button"
              class="hm-cell ${sevClass} ${isSelected ? 'selected' : ''}"
              data-likelihood="${likelihood}"
              data-impact="${impact}"
              aria-label="${escapeHtml(ariaLabel)}"
              aria-pressed="${isSelected ? 'true' : 'false'}"
              ${count === 0 ? 'disabled' : ''}
            >
              <span class="hm-score-corner">${score}</span>
              ${
                count > 0
                  ? `<span class="hm-count">${count}</span><span class="hm-sub">${count === 1 ? 'control' : 'controls'}</span>`
                  : `<span class="hm-count-empty">—</span>`
              }
            </button>
          `);
        }
      }

      // Bottom axis labels: corner spacer + I1..I5
      cellsHtml.push(`<div class="hm-axis-tick" aria-hidden="true"></div>`);
      for (let impact = 1; impact <= 5; impact += 1) {
        cellsHtml.push(`<div class="hm-axis-tick" aria-hidden="true">I${impact}</div>`);
      }

      grid.innerHTML = cellsHtml.join('');

      grid.querySelectorAll('.hm-cell:not(:disabled)').forEach(btn => {
        btn.addEventListener('click', () => {
          const likelihood = Number(btn.dataset.likelihood);
          const impact = Number(btn.dataset.impact);
          if (
            state.selectedHeatmapCell &&
            state.selectedHeatmapCell.likelihood === likelihood &&
            state.selectedHeatmapCell.impact === impact
          ) {
            state.selectedHeatmapCell = null;
          } else {
            state.selectedHeatmapCell = { likelihood, impact };
          }
          updateAllViews();
        });
      });
    }

    // Heatmap selection label & reset button
    const selLabel = document.getElementById('heatmapSelectionLabel');
    const resetHeatmapBtn = document.getElementById('resetHeatmapBtn');
    if (state.selectedHeatmapCell) {
      const { likelihood, impact } = state.selectedHeatmapCell;
      if (selLabel) {
        selLabel.hidden = false;
        selLabel.textContent = `${mode === 'inherent' ? 'Inherent' : 'Residual'} L${likelihood}×I${impact} (Score ${likelihood * impact})`;
      }
      if (resetHeatmapBtn) resetHeatmapBtn.hidden = false;
    } else {
      if (selLabel) selLabel.hidden = true;
      if (resetHeatmapBtn) resetHeatmapBtn.hidden = true;
    }

    // 3. Audit Testing Summary (Right Aside)
    const totalControls = controls.length;
    const totalTag = document.getElementById('totalControlsTag');
    if (totalTag) totalTag.textContent = `${totalControls} Controls Tested`;

    const effectiveCount = controls.filter(c => c.testResult === 'Effective').length;
    const remediationCount = controls.filter(c => c.testResult === 'Remediation In Progress').length;
    const deficiencyCount = controls.filter(c => c.testResult === 'Deficiency Found').length;

    const pct = count => (totalControls > 0 ? Math.round((count / totalControls) * 100) : 0);

    const outcomeBar = document.getElementById('outcomeBar');
    if (outcomeBar) {
      outcomeBar.innerHTML = `
        <div class="outcome-seg-effective" style="width:${pct(effectiveCount)}%" title="Effective: ${effectiveCount}"></div>
        <div class="outcome-seg-remediation" style="width:${pct(remediationCount)}%" title="Remediation In Progress: ${remediationCount}"></div>
        <div class="outcome-seg-deficiency" style="width:${pct(deficiencyCount)}%" title="Deficiency Found: ${deficiencyCount}"></div>
      `;
    }

    const outcomeStats = document.getElementById('outcomeStats');
    if (outcomeStats) {
      outcomeStats.innerHTML = `
        <div class="outcome-row">
          <span class="outcome-label"><span class="dot dot-effective"></span>Effective</span>
          <span class="outcome-val">${effectiveCount} (${pct(effectiveCount)}%)</span>
        </div>
        <div class="outcome-row">
          <span class="outcome-label"><span class="dot dot-remediation"></span>Remediation In Progress</span>
          <span class="outcome-val">${remediationCount} (${pct(remediationCount)}%)</span>
        </div>
        <div class="outcome-row">
          <span class="outcome-label"><span class="dot dot-deficiency"></span>Deficiency Found</span>
          <span class="outcome-val">${deficiencyCount} (${pct(deficiencyCount)}%)</span>
        </div>
      `;
    }

    // Line of Defense mix
    const lodMixList = document.getElementById('lodMixList');
    if (lodMixList) {
      const lodCounts = ['1LoD', '2LoD', '3LoD'].map(lod => ({
        label: lod,
        count: controls.filter(c => c.lineOfDefense === lod).length
      }));
      lodMixList.innerHTML = lodCounts
        .map(item => `<span class="mix-chip">${escapeHtml(item.label)} <strong>${item.count}</strong></span>`)
        .join('');
    }

    // Automation mix
    const autoMixList = document.getElementById('automationMixList');
    if (autoMixList) {
      const autoCounts = ['Automated', 'IT-Dependent', 'Manual'].map(auto => ({
        label: auto,
        count: controls.filter(c => c.automation === auto).length
      }));
      autoMixList.innerHTML = autoCounts
        .map(item => `<span class="mix-chip">${escapeHtml(item.label)} <strong>${item.count}</strong></span>`)
        .join('');
    }
  }

  function populateFilterDropdowns() {
    const pillars = safeArray(DATA && DATA.pillars);
    const controls = safeArray(DATA && DATA.controls);

    const pillarSelect = document.getElementById('pillarFilter');
    if (pillarSelect) {
      pillarSelect.innerHTML =
        `<option value="all">All ${pillars.length} Pillars</option>` +
        pillars
          .map(
            p =>
              `<option value="${escapeHtml(p.id)}">${escapeHtml(p.code)} — ${escapeHtml(p.name)}</option>`
          )
          .join('');
    }

    const regSet = new Set();
    controls.forEach(c => {
      safeArray(c.regulations).forEach(r => {
        if (r) regSet.add(r);
      });
    });
    const sortedRegs = Array.from(regSet).sort((a, b) => a.localeCompare(b));

    const regSelect = document.getElementById('regFilter');
    if (regSelect) {
      regSelect.innerHTML =
        `<option value="all">All Regulations (${sortedRegs.length})</option>` +
        sortedRegs
          .map(reg => `<option value="${escapeHtml(reg)}">${escapeHtml(reg)}</option>`)
          .join('');
    }
  }

  function syncFilterInputs() {
    const pillarSelect = document.getElementById('pillarFilter');
    if (pillarSelect) pillarSelect.value = String(state.pillarFilter);

    const regSelect = document.getElementById('regFilter');
    if (regSelect) regSelect.value = state.regFilter;

    const searchInput = document.getElementById('searchFilter');
    if (searchInput && searchInput.value !== state.searchQuery) {
      searchInput.value = state.searchQuery;
    }

    document.querySelectorAll('#resultFilterGroup .pill-filter').forEach(btn => {
      const active = btn.dataset.result === state.resultFilter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-risk-mode]').forEach(btn => {
      const active = btn.dataset.riskMode === state.riskMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function renderRcmAndInspector() {
    const allControls = safeArray(DATA && DATA.controls);
    const filtered = getFilteredControls();

    // Ensure a valid control is selected if filtered is non-empty
    if (filtered.length > 0) {
      const stillVisible = filtered.some(c => c.id === state.selectedControlId);
      if (!stillVisible) {
        state.selectedControlId = filtered[0].id;
      }
    } else {
      state.selectedControlId = null;
    }

    // Update counts & active filter chips
    const countLabel = document.getElementById('rcmCountLabel');
    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${allControls.length} controls`;
    }

    const resetAllBtn = document.getElementById('resetAllFiltersBtn');
    const filtersActive = hasActiveFilters();
    if (resetAllBtn) resetAllBtn.hidden = !filtersActive;

    const chipsEl = document.getElementById('activeFilterChips');
    if (chipsEl) {
      const chips = [];
      if (state.pillarFilter !== 'all') {
        const p = getPillar(state.pillarFilter);
        chips.push(`Pillar: ${p ? `${p.code} ${p.name}` : state.pillarFilter}`);
      }
      if (state.regFilter !== 'all') {
        chips.push(`Regulation: ${state.regFilter}`);
      }
      if (state.resultFilter !== 'all') {
        chips.push(`Result: ${state.resultFilter}`);
      }
      if (state.selectedHeatmapCell) {
        const { likelihood, impact } = state.selectedHeatmapCell;
        chips.push(
          `Matrix (${state.riskMode === 'inherent' ? 'Inherent' : 'Residual'}): L${likelihood}×I${impact}`
        );
      }
      if (state.searchQuery.trim()) {
        chips.push(`Search: "${state.searchQuery.trim()}"`);
      }

      if (chips.length > 0) {
        chipsEl.hidden = false;
        chipsEl.innerHTML = chips
          .map(text => `<span class="filter-chip">${escapeHtml(text)}</span>`)
          .join('');
      } else {
        chipsEl.hidden = true;
        chipsEl.innerHTML = '';
      }
    }

    // Render RCM table body
    const tbody = document.getElementById('rcmTableBody');
    const emptyState = document.getElementById('rcmEmptyState');

    if (tbody) {
      if (filtered.length === 0) {
        tbody.innerHTML = '';
        if (emptyState) emptyState.hidden = false;
      } else {
        if (emptyState) emptyState.hidden = true;
        tbody.innerHTML = filtered
          .map(control => {
            const pillar = getPillar(control.pillarId);
            const inh = getRating(control, 'inherent');
            const res = getRating(control, 'residual');
            const isSelected = control.id === state.selectedControlId;
            const resCls = getResultClass(control.testResult);
            const regTags = safeArray(control.regulations)
              .map(r => `<span class="reg-tag">${escapeHtml(r)}</span>`)
              .join('');

            return `
              <tr
                class="${isSelected ? 'selected' : ''}"
                data-control-id="${escapeHtml(control.id)}"
                tabindex="0"
                aria-selected="${isSelected ? 'true' : 'false'}"
              >
                <td>
                  <span class="rcm-id">${escapeHtml(control.id)}</span>
                  <span class="rcm-pillar-mini">${pillar ? escapeHtml(pillar.code) : ''}</span>
                </td>
                <td>
                  <div class="rcm-title">${escapeHtml(control.title)}</div>
                  <div class="rcm-process">${escapeHtml(control.processArea)}</div>
                  <div class="tag-list">${regTags}</div>
                </td>
                <td class="risk-delta-cell">
                  <span class="score-pill ${getSeverityClass(inh.score)}" title="Inherent Risk Score">${inh.score}</span>
                  <span class="delta-arrow" aria-hidden="true">→</span>
                  <span class="score-pill ${getSeverityClass(res.score)}" title="Residual Risk Score">${res.score}</span>
                </td>
                <td class="design-meta">
                  ${escapeHtml(control.controlType)}
                  <span class="design-meta-sub">${escapeHtml(control.automation)} · ${escapeHtml(control.lineOfDefense)}</span>
                </td>
                <td>
                  <span class="result-badge ${resCls}">${escapeHtml(control.testResult)}</span>
                </td>
              </tr>
            `;
          })
          .join('');

        tbody.querySelectorAll('tr[data-control-id]').forEach(row => {
          const selectRow = () => {
            state.selectedControlId = row.dataset.controlId;
            renderRcmAndInspector();
          };
          row.addEventListener('click', selectRow);
          row.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              selectRow();
            }
          });
        });
      }
    }

    // Render Master-Detail Audit Workpaper Inspector
    renderWorkpaperInspector(filtered);
  }

  function renderWorkpaperInspector(filtered) {
    const inspector = document.getElementById('workpaperInspector');
    if (!inspector) return;

    const currentIndex = filtered.findIndex(c => c.id === state.selectedControlId);
    const control = currentIndex >= 0 ? filtered[currentIndex] : null;

    if (!control) {
      inspector.innerHTML = `
        <div class="wp-header-strip">
          <span class="wp-ref">AUDIT WORKPAPER INSPECTOR</span>
        </div>
        <div class="empty-state">
          <p class="empty-title">No workpaper selected.</p>
          <p class="empty-desc">Adjust active filters to display and inspect control workpapers.</p>
        </div>
      `;
      return;
    }

    const pillar = getPillar(control.pillarId);
    const inh = getRating(control, 'inherent');
    const res = getRating(control, 'residual');
    const resultCls = getResultClass(control.testResult);
    const tp = control.testProcedure || {};
    const rem = control.remediation || {};
    const regTags = safeArray(control.regulations)
      .map(r => `<span class="reg-tag">${escapeHtml(r)}</span>`)
      .join('');
    const ownerRoleText = String(control.ownerRole || '—');
    const ownerDisplay =
      control.lineOfDefense && ownerRoleText.includes(control.lineOfDefense)
        ? ownerRoleText
        : `${ownerRoleText}${control.lineOfDefense ? ` (${control.lineOfDefense})` : ''}`;

    inspector.innerHTML = `
      <div class="wp-header-strip">
        <span class="wp-ref">WORKPAPER · ${escapeHtml(control.id)}${pillar ? ` · ${escapeHtml(pillar.code)}` : ''}</span>
        <span class="result-badge ${resultCls}">${escapeHtml(control.testResult)}</span>
      </div>

      <div class="wp-body">
        <h3 class="wp-title">${escapeHtml(control.title)}</h3>
        <p class="wp-subtitle">${escapeHtml(control.processArea)}${pillar ? ` — ${escapeHtml(pillar.name)}` : ''}</p>
        <div class="tag-list">${regTags}</div>

        <div class="wp-meta-grid">
          <div class="wp-meta-item">
            <span class="wp-meta-label">Control Owner &amp; Line</span>
            <span class="wp-meta-val">${escapeHtml(ownerDisplay)}</span>
          </div>
          <div class="wp-meta-item">
            <span class="wp-meta-label">Control Design</span>
            <span class="wp-meta-val">${escapeHtml(control.controlType)} · ${escapeHtml(control.automation)}</span>
          </div>
          <div class="wp-meta-item">
            <span class="wp-meta-label">Inherent Risk (Gross)</span>
            <span class="wp-meta-val mono">L${inh.likelihood} × I${inh.impact} = ${inh.score} (${getSeverityLabel(inh.score)})</span>
          </div>
          <div class="wp-meta-item">
            <span class="wp-meta-label">Residual Risk (Net)</span>
            <span class="wp-meta-val mono">L${res.likelihood} × I${res.impact} = ${res.score} (${getSeverityLabel(res.score)})</span>
          </div>
        </div>

        <div class="wp-block">
          <h4 class="wp-block-heading">1. Risk Statement</h4>
          <p>${escapeHtml(control.riskStatement)}</p>
        </div>

        <div class="wp-block">
          <h4 class="wp-block-heading">2. Control Activity</h4>
          <p>${escapeHtml(control.controlActivity)}</p>
        </div>

        <div class="wp-block">
          <h4 class="wp-block-heading">3. Wirksamkeitsprüfung (Testing Procedure)</h4>
          <div class="wp-test-grid">
            <div class="wp-test-item">
              <span class="wp-meta-label">Test Method</span>
              <span class="wp-meta-val">${escapeHtml(tp.method || '—')}</span>
            </div>
            <div class="wp-test-item">
              <span class="wp-meta-label">Period Tested</span>
              <span class="wp-meta-val mono">${escapeHtml(tp.periodTested || '—')}</span>
            </div>
            <div class="wp-test-item full-span">
              <span class="wp-meta-label">Sample Size</span>
              <span class="wp-meta-val mono">${escapeHtml(tp.sampleSize || '—')}</span>
            </div>
            <div class="wp-test-item full-span">
              <span class="wp-meta-label">Evidence Reviewed</span>
              <span class="wp-meta-val">${escapeHtml(tp.evidenceReviewed || '—')}</span>
            </div>
          </div>
        </div>

        <div class="wp-block">
          <h4 class="wp-block-heading">4. Audit Finding</h4>
          <div class="wp-finding-box ${resultCls}">
            ${escapeHtml(control.findingNote)}
          </div>
        </div>

        <div class="wp-block">
          <h4 class="wp-block-heading">5. 90-Day Remediation Plan</h4>
          <table class="remediation-table">
            <tbody>
              <tr>
                <th scope="row">Action</th>
                <td>${escapeHtml(rem.action || '—')}</td>
              </tr>
              <tr>
                <th scope="row">Responsible</th>
                <td>${escapeHtml(rem.owner || '—')}</td>
              </tr>
              <tr>
                <th scope="row">Target Date</th>
                <td class="mono">${escapeHtml(rem.dueDate || '—')}</td>
              </tr>
              <tr>
                <th scope="row">Status</th>
                <td class="mono">${escapeHtml(rem.status || '—')}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="wp-block">
          <h4 class="wp-block-heading">6. Specialist Commentary</h4>
          <div class="commentary-box">
            <div class="commentary-author">Practitioner Perspective · Felipe Martins Gama</div>
            <p class="commentary-text">${escapeHtml(control.specialistCommentary)}</p>
          </div>
        </div>
      </div>

      <div class="wp-footer-nav">
        <button type="button" class="wp-nav-btn" id="wpPrevBtn" ${currentIndex <= 0 ? 'disabled' : ''}>Previous</button>
        <span class="wp-counter">Control ${currentIndex + 1} of ${filtered.length}</span>
        <button type="button" class="wp-nav-btn" id="wpNextBtn" ${currentIndex >= filtered.length - 1 ? 'disabled' : ''}>Next</button>
      </div>
    `;

    const prevBtn = document.getElementById('wpPrevBtn');
    const nextBtn = document.getElementById('wpNextBtn');
    if (prevBtn && currentIndex > 0) {
      prevBtn.addEventListener('click', () => {
        state.selectedControlId = filtered[currentIndex - 1].id;
        renderRcmAndInspector();
      });
    }
    if (nextBtn && currentIndex < filtered.length - 1) {
      nextBtn.addEventListener('click', () => {
        state.selectedControlId = filtered[currentIndex + 1].id;
        renderRcmAndInspector();
      });
    }
  }

  function renderDeBridge() {
    const tbody = document.getElementById('deBridgeBody');
    if (!tbody) return;
    const rows = safeArray(DATA && DATA.deBridge);

    tbody.innerHTML = rows
      .map(row => {
        const anchorContent = Array.isArray(row.anchor)
          ? `<div class="tag-list">${formatAnchorTags(row.anchor)}</div>`
          : `<span class="bridge-anchor-text">${escapeHtml(row.anchor)}</span>`;
        return `
          <tr>
            <td>${escapeHtml(row.international)}</td>
            <td><span class="de-term-strong">${escapeHtml(row.german)}</span></td>
            <td>${anchorContent}</td>
            <td>${escapeHtml(row.practicalProof)}</td>
          </tr>
        `;
      })
      .join('');
  }

  function renderTrackRecord() {
    const profile = (DATA && DATA.profile) || {};

    const expList = document.getElementById('trackRecordList');
    if (expList) {
      const records = safeArray(profile.trackRecord);
      expList.innerHTML = records
        .map(item => {
          const highlights = safeArray(item.highlights)
            .map(h => `<li>${escapeHtml(h)}</li>`)
            .join('');
          return `
            <div class="experience-item">
              <div>
                <div class="exp-period">${escapeHtml(item.period)}</div>
                <div class="exp-location">${escapeHtml(item.location)}</div>
              </div>
              <div>
                <h4 class="exp-role">${escapeHtml(item.role)}</h4>
                <div class="exp-org">${escapeHtml(item.org)}</div>
                ${highlights ? `<ul class="exp-highlights">${highlights}</ul>` : ''}
              </div>
            </div>
          `;
        })
        .join('');
    }

    const eduList = document.getElementById('educationList');
    if (eduList) {
      const education = safeArray(profile.education);
      eduList.innerHTML = education
        .map(
          item => `
            <div class="education-item">
              <div class="edu-period">${escapeHtml(item.period)}</div>
              <h4 class="edu-degree">${escapeHtml(item.degree)}</h4>
              <div class="edu-institution">${escapeHtml(item.institution)}</div>
              <p class="edu-details">${escapeHtml(item.details)}</p>
            </div>
          `
        )
        .join('');
    }
  }

  /* =========================================================
     EVENT WIRING & STATE UPDATES
     ========================================================= */
  function resetAllFilters() {
    state.pillarFilter = 'all';
    state.regFilter = 'all';
    state.resultFilter = 'all';
    state.selectedHeatmapCell = null;
    state.searchQuery = '';
    syncFilterInputs();
    updateAllViews();
  }

  function updateAllViews() {
    renderPillarStrip();
    renderHeatmapAndSummary();
    renderRcmAndInspector();
  }

  function bindEvents() {
    // Print triggers
    const printBtn = document.getElementById('printWorkpaperBtn');
    const footerPrintBtn = document.getElementById('footerPrintBtn');
    const triggerPrint = () => window.print();
    if (printBtn) printBtn.addEventListener('click', triggerPrint);
    if (footerPrintBtn) footerPrintBtn.addEventListener('click', triggerPrint);

    // Clear pillar filter
    const clearPillarBtn = document.getElementById('clearPillarBtn');
    if (clearPillarBtn) {
      clearPillarBtn.addEventListener('click', () => {
        state.pillarFilter = 'all';
        syncFilterInputs();
        updateAllViews();
      });
    }

    // Inherent vs Residual toggle
    document.querySelectorAll('[data-risk-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.riskMode;
        if (nextMode !== state.riskMode) {
          state.riskMode = nextMode;
          state.selectedHeatmapCell = null;
          syncFilterInputs();
          updateAllViews();
        }
      });
    });

    // Reset heatmap cell filter
    const resetHeatmapBtn = document.getElementById('resetHeatmapBtn');
    if (resetHeatmapBtn) {
      resetHeatmapBtn.addEventListener('click', () => {
        state.selectedHeatmapCell = null;
        updateAllViews();
      });
    }

    // Pillar select
    const pillarFilter = document.getElementById('pillarFilter');
    if (pillarFilter) {
      pillarFilter.addEventListener('change', () => {
        state.pillarFilter = pillarFilter.value === 'all' ? 'all' : Number(pillarFilter.value);
        updateAllViews();
      });
    }

    // Regulation select
    const regFilter = document.getElementById('regFilter');
    if (regFilter) {
      regFilter.addEventListener('change', () => {
        state.regFilter = regFilter.value;
        updateAllViews();
      });
    }

    // Search input
    const searchFilter = document.getElementById('searchFilter');
    if (searchFilter) {
      searchFilter.addEventListener('input', () => {
        state.searchQuery = searchFilter.value;
        renderRcmAndInspector();
      });
    }

    // Result segmented buttons
    document.querySelectorAll('#resultFilterGroup .pill-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        state.resultFilter = btn.dataset.result;
        syncFilterInputs();
        renderRcmAndInspector();
      });
    });

    // Reset all filters
    const resetAllBtn = document.getElementById('resetAllFiltersBtn');
    const emptyResetBtn = document.getElementById('emptyResetBtn');
    if (resetAllBtn) resetAllBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    // Annex tab switcher (click + keyboard navigation)
    const tablist = document.getElementById('annexTablist');
    if (tablist) {
      const tabs = Array.from(tablist.querySelectorAll('.annex-tab'));
      tabs.forEach((tabBtn, idx) => {
        tabBtn.addEventListener('click', () => {
          const nextTab = tabBtn.dataset.annexTab;
          if (nextTab && nextTab !== state.activeAnnexTab) {
            state.activeAnnexTab = nextTab;
            renderAnnexes();
          }
        });

        tabBtn.addEventListener('keydown', event => {
          let targetIdx = -1;
          if (event.key === 'ArrowRight') targetIdx = (idx + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') targetIdx = (idx - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') targetIdx = 0;
          else if (event.key === 'End') targetIdx = tabs.length - 1;

          if (targetIdx >= 0) {
            event.preventDefault();
            const targetBtn = tabs[targetIdx];
            state.activeAnnexTab = targetBtn.dataset.annexTab;
            renderAnnexes();
            targetBtn.focus();
          }
        });
      });
    }

    // Delegated click handler for all [data-jump-control] buttons
    document.addEventListener('click', event => {
      const jumpBtn = event.target.closest('[data-jump-control]');
      if (jumpBtn) {
        const ctrlId = jumpBtn.getAttribute('data-jump-control');
        if (ctrlId) {
          event.preventDefault();
          jumpToControl(ctrlId);
        }
      }
    });
  }

  /* =========================================================
     PHASE 2: CROSS-WORKPAPER JUMPS, BRIEFING MODE & ANNEXES A-D
     ========================================================= */
  function formatEurValue(val) {
    if (val === null || val === undefined || val === '') return '—';
    if (typeof val === 'number') {
      return 'EUR ' + val.toLocaleString('en-US');
    }
    return String(val);
  }

  function renderControlBadge(controlId) {
    const clean = String(controlId || '').trim();
    if (!clean) return '';
    return `<button type="button" class="control-jump-btn" data-jump-control="${escapeHtml(clean)}" title="Inspect ${escapeHtml(clean)} in Section 03 Workpaper Inspector">${escapeHtml(clean)} →</button>`;
  }

  function linkifyControlIds(value) {
    const escaped = escapeHtml(value);
    if (!escaped) return '';
    return escaped.replace(/\b(IKS-[A-Z0-9]+-\d+)\b/g, match => {
      if (CONTROL_IDS_SET.size === 0 || CONTROL_IDS_SET.has(match)) {
        return `<button type="button" class="control-jump-btn" data-jump-control="${match}" title="Inspect ${match} in Section 03 Workpaper Inspector">${match} →</button>`;
      }
      return match;
    });
  }

  function getAnnexStatusClass(value) {
    const norm = String(value || '').trim().toLowerCase();
    if (!norm) return '';
    if (
      norm.includes('prohibited') ||
      norm.includes('blocked') ||
      norm.includes('gap') ||
      norm === 'high' ||
      norm.startsWith('high-risk') ||
      norm.includes('deficien')
    ) {
      return 'is-deficiency';
    }
    if (
      norm.includes('remediation') ||
      norm.includes('progress') ||
      norm.includes('rollout') ||
      norm.includes('drafted') ||
      norm === 'moderate' ||
      norm.startsWith('limited') ||
      norm.startsWith('wesentliche') ||
      norm.includes('tier-1') ||
      norm.includes('investigat') ||
      norm.includes('open')
    ) {
      return 'is-remediation';
    }
    if (
      norm.includes('approved') ||
      norm.includes('implemented') ||
      norm.includes('tested') ||
      norm.includes('closed') ||
      norm === 'low' ||
      norm.startsWith('minimal') ||
      norm.includes('effective') ||
      norm.includes('complete') ||
      norm.includes('verified')
    ) {
      return 'is-effective';
    }
    return '';
  }

  function jumpToControl(controlId) {
    const controls = safeArray(DATA && DATA.controls);
    const normTarget = String(controlId || '').trim().toUpperCase();
    const matched = controls.find(c => String(c.id || '').toUpperCase() === normTarget);
    if (!matched) return;

    const currentlyVisible = getFilteredControls().some(c => c.id === matched.id);
    if (!currentlyVisible) {
      state.pillarFilter = 'all';
      state.regFilter = 'all';
      state.resultFilter = 'all';
      state.selectedHeatmapCell = null;
      state.searchQuery = '';
      syncFilterInputs();
      renderPillarStrip();
      renderHeatmapAndSummary();
    }

    state.selectedControlId = matched.id;
    renderRcmAndInspector();

    const scrollTarget =
      window.innerWidth <= 1120
        ? document.getElementById('workpaperInspector')
        : document.getElementById('rcm-section');
    if (scrollTarget) {
      scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const inspector = document.getElementById('workpaperInspector');
    if (inspector) {
      inspector.classList.add('inspector-flash');
      window.setTimeout(() => {
        inspector.classList.remove('inspector-flash');
      }, 950);
    }
  }

  function jumpToAnnex(tabKey, optionalControlId) {
    const key = String(tabKey || '').trim().toLowerCase();
    if (key === 'rcm' && optionalControlId) {
      jumpToControl(optionalControlId);
      return;
    }

    const validTabs = ['forensic', 'outsourcing', 'ai', 'ohb'];
    if (validTabs.includes(key)) {
      state.activeAnnexTab = key;
      renderAnnexes();
      const annexSection = document.getElementById('annexes');
      if (annexSection) {
        annexSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    if (optionalControlId) {
      jumpToControl(optionalControlId);
    }
  }

  function formatPointerTargetLabel(targetTab, controlId) {
    const tab = String(targetTab || '').toLowerCase();
    const map = {
      rcm: 'SECTION 03 · RCM REGISTER',
      forensic: 'ANNEX A · FORENSIC CASE',
      outsourcing: 'ANNEX B · OUTSOURCING & LKSG',
      ai: 'ANNEX C · AI SYSTEM INVENTORY',
      ohb: 'ANNEX D · OHB & 100-DAY TRACKER'
    };
    const base = map[tab] || 'WORKPAPER MODULE';
    return controlId ? `${base} · ${controlId}` : base;
  }

  function initExecutiveBriefing() {
    const existing = document.getElementById('executive-briefing');
    if (existing) existing.remove();

    if (typeof window === 'undefined' || !window.location) return;
    let rawSlug = '';
    try {
      const params = new URLSearchParams(window.location.search);
      rawSlug = String(params.get('brief') || '').trim().toLowerCase();
    } catch (_err) {
      rawSlug = '';
    }

    const briefs = DEEPDIVES && DEEPDIVES.sniperBriefs;
    const brief =
      rawSlug && briefs && Object.prototype.hasOwnProperty.call(briefs, rawSlug)
        ? briefs[rawSlug]
        : null;

    if (!brief) return;

    const dossierSection = document.querySelector('.dossier-section');
    if (!dossierSection) return;

    const pillarsRows = safeArray(brief.pillars)
      .map(
        p => `
          <tr>
            <td class="mono" style="white-space:nowrap;font-weight:600;color:var(--forest);">${escapeHtml(p.code)}</td>
            <td style="font-weight:600;">${escapeHtml(p.area)}</td>
            <td>${linkifyControlIds(p.challenge)}</td>
            <td>${linkifyControlIds(p.executionApproach)}</td>
          </tr>
        `
      )
      .join('');

    const roadmapCols = safeArray(brief.ninetyDayPlan)
      .map(phase => {
        const items = safeArray(phase.deliverables)
          .map(d => `<li>${linkifyControlIds(d)}</li>`)
          .join('');
        return `
          <div class="roadmap-col">
            <div class="roadmap-horizon">${escapeHtml(phase.horizon)}</div>
            <h4 class="roadmap-focus">${escapeHtml(phase.focus)}</h4>
            ${items ? `<ul class="roadmap-list">${items}</ul>` : ''}
          </div>
        `;
      })
      .join('');

    const pointersHtml = safeArray(brief.deepDivePointers)
      .map(ptr => {
        const targetLabel = formatPointerTargetLabel(ptr.targetTab, ptr.controlId);
        return `
          <button
            type="button"
            class="pointer-card"
            data-pointer-tab="${escapeHtml(ptr.targetTab || '')}"
            data-pointer-control="${escapeHtml(ptr.controlId || '')}"
          >
            <div class="pointer-top">
              <span class="pointer-target-tag">${escapeHtml(targetLabel)}</span>
              <span class="pointer-cta">Open Module →</span>
            </div>
            <div class="pointer-label">${escapeHtml(ptr.label)}</div>
            <div class="pointer-rationale">${escapeHtml(ptr.rationale)}</div>
          </button>
        `;
      })
      .join('');

    const section = document.createElement('section');
    section.id = 'executive-briefing';
    section.className = 'workpaper-section briefing-section';
    section.setAttribute('aria-labelledby', 'briefingTitle');

    section.innerHTML = `
      <div class="container">
        <article class="sheet sheet-briefing">
          <div class="briefing-top-bar">
            <div class="briefing-top-meta">
              <span class="briefing-ref">${escapeHtml(brief.docRef || 'EXECUTIVE READINESS MEMO')}</span>
              ${brief.badge ? `<span class="briefing-badge">${escapeHtml(brief.badge)}</span>` : ''}
              ${brief.targetContext ? `<span class="briefing-context">${escapeHtml(brief.targetContext)}</span>` : ''}
            </div>
            <button type="button" class="btn-close-brief" id="closeBriefingBtn">Close Briefing View</button>
          </div>

          <div class="briefing-body">
            <h2 class="briefing-title" id="briefingTitle">${escapeHtml(brief.title)}</h2>
            ${brief.subtitle ? `<p class="briefing-subtitle">${escapeHtml(brief.subtitle)}</p>` : ''}

            <div class="briefing-thesis">
              <div class="briefing-thesis-label">Executive Readiness Thesis</div>
              <p>${linkifyControlIds(brief.executiveThesis)}</p>
            </div>

            ${
              pillarsRows
                ? `
              <div class="briefing-block">
                <h3 class="briefing-subhead">Regulatory &amp; Operational Focus Matrix</h3>
                <div class="briefing-table-wrap">
                  <div class="table-scroll">
                    <table class="data-table" aria-label="Executive briefing regulatory focus pillars">
                      <thead>
                        <tr>
                          <th scope="col">Ref</th>
                          <th scope="col">Regulatory / Governance Area</th>
                          <th scope="col">Supervisory &amp; Operational Challenge</th>
                          <th scope="col">Applied Execution Approach</th>
                        </tr>
                      </thead>
                      <tbody>${pillarsRows}</tbody>
                    </table>
                  </div>
                </div>
              </div>
            `
                : ''
            }

            ${
              roadmapCols
                ? `
              <div class="briefing-block">
                <h3 class="briefing-subhead">Pragmatic 90-Day Contribution Plan</h3>
                <div class="roadmap-grid">${roadmapCols}</div>
              </div>
            `
                : ''
            }

            ${
              pointersHtml
                ? `
              <div class="briefing-block">
                <h3 class="briefing-subhead">Direct Workpaper &amp; Annex Evidence Pointers</h3>
                <div class="pointer-grid">${pointersHtml}</div>
              </div>
            `
                : ''
            }
          </div>
        </article>
      </div>
    `;

    dossierSection.insertAdjacentElement('afterend', section);

    const closeBtn = document.getElementById('closeBriefingBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        section.remove();
        try {
          const url = new URL(window.location.href);
          url.searchParams.delete('brief');
          const nextSearch = url.searchParams.toString();
          const cleanHref = url.pathname + (nextSearch ? '?' + nextSearch : '') + url.hash;
          window.history.replaceState({}, document.title, cleanHref);
        } catch (_e) {
          // Ignore URL rewrite errors under restricted file:// contexts
        }
      });
    }

    section.querySelectorAll('.pointer-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-pointer-tab') || '';
        const controlId = btn.getAttribute('data-pointer-control') || '';
        jumpToAnnex(targetTab, controlId);
      });
    });
  }

  function renderForensicAnnex() {
    const fc = (DEEPDIVES && DEEPDIVES.forensicCase) || null;
    if (!fc) {
      return `<div class="empty-state"><p class="empty-title">Forensic case workpaper unavailable.</p></div>`;
    }

    const statusCls = getAnnexStatusClass(fc.status);

    const timelineRows = safeArray(fc.timeline)
      .map(
        step => `
          <tr>
            <td class="mono" style="white-space:nowrap;font-weight:600;">${escapeHtml(step.day)}</td>
            <td style="font-weight:600;white-space:nowrap;">${escapeHtml(step.phase)}</td>
            <td>${linkifyControlIds(step.action)}</td>
            <td class="mono" style="font-size:0.77rem;color:var(--slate);">${linkifyControlIds(step.artifact)}</td>
          </tr>
        `
      )
      .join('');

    const anomalyRows = safeArray(fc.anomalies)
      .map(
        item => `
          <tr>
            <td class="mono" style="white-space:nowrap;font-weight:600;">${escapeHtml(item.id)}</td>
            <td style="font-weight:500;">${escapeHtml(item.pattern)}</td>
            <td class="mono">${escapeHtml(item.invoiceCount)}</td>
            <td class="mono" style="white-space:nowrap;font-weight:600;">${escapeHtml(formatEurValue(item.amountEur))}</td>
            <td>${escapeHtml(item.detectionMethod)}</td>
            <td>${linkifyControlIds(item.controlGap)}</td>
          </tr>
        `
      )
      .join('');

    const remCards = safeArray(fc.remediationLinks)
      .map(link => {
        const linkCls = getAnnexStatusClass(link.status);
        return `
          <div class="rem-link-card">
            <div class="rem-link-top">
              ${renderControlBadge(link.controlId)}
              <span class="result-badge ${linkCls}">${escapeHtml(link.status)}</span>
            </div>
            <p class="rem-link-gap"><strong>Gap Identified:</strong> ${linkifyControlIds(link.gapSummary)}</p>
            <p class="rem-link-upgrade"><strong>Control Upgrade:</strong> ${linkifyControlIds(link.controlUpgrade)}</p>
          </div>
        `;
      })
      .join('');

    return `
      <div class="annex-head-row">
        <div>
          <div class="section-index mono">ANNEX A · CASE REF: ${escapeHtml(fc.caseId)}</div>
          <h3 class="annex-title">${escapeHtml(fc.title)}</h3>
        </div>
        <span class="result-badge ${statusCls}">${escapeHtml(fc.status)}</span>
      </div>

      <p class="annex-lead">${linkifyControlIds(fc.executiveSummary)}</p>

      <div class="annex-meta-grid">
        <div class="annex-meta-cell">
          <span class="wp-meta-label">Case Identifier</span>
          <span class="wp-meta-val mono">${escapeHtml(fc.caseId)}</span>
        </div>
        <div class="annex-meta-cell">
          <span class="wp-meta-label">Trigger &amp; Intake Channel</span>
          <span class="wp-meta-val">${escapeHtml(fc.triggerChannel)}</span>
        </div>
        <div class="annex-meta-cell">
          <span class="wp-meta-label">Statutory &amp; Standard Basis</span>
          <span class="wp-meta-val">${escapeHtml(fc.statutoryBasis)}</span>
        </div>
        <div class="annex-meta-cell">
          <span class="wp-meta-label">Period Examined</span>
          <span class="wp-meta-val mono">${escapeHtml(fc.periodExamined)}</span>
        </div>
        <div class="annex-meta-cell">
          <span class="wp-meta-label">Population Analysed</span>
          <span class="wp-meta-val mono">${escapeHtml(fc.populationAnalysed)}</span>
        </div>
        <div class="annex-meta-cell">
          <span class="wp-meta-label">Quantified Exposure</span>
          <span class="wp-meta-val mono">${escapeHtml(fc.quantifiedExposure)}</span>
        </div>
      </div>

      <div class="annex-block">
        <h4 class="annex-subhead">1. Investigation Chronology &amp; Evidentiary Chain</h4>
        <div class="annex-table-frame">
          <div class="table-scroll">
            <table class="data-table compact-table" aria-label="Forensic investigation chronology">
              <thead>
                <tr>
                  <th scope="col">Timeline</th>
                  <th scope="col">Phase</th>
                  <th scope="col">Investigative Procedure Executed</th>
                  <th scope="col">Workpaper Artifact</th>
                </tr>
              </thead>
              <tbody>${timelineRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="annex-block">
        <h4 class="annex-subhead">2. P2P &amp; Counterparty Anomaly Register</h4>
        <div class="annex-table-frame">
          <div class="table-scroll">
            <table class="data-table compact-table" aria-label="Detected forensic anomalies">
              <thead>
                <tr>
                  <th scope="col">Ref</th>
                  <th scope="col">Anomaly Pattern</th>
                  <th scope="col">Invoices</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Detection Method</th>
                  <th scope="col">Underlying Control Gap</th>
                </tr>
              </thead>
              <tbody>${anomalyRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="annex-block">
        <h4 class="annex-subhead">3. Linked IKS Control Remediation (Click ID to Open Section 03 Workpaper)</h4>
        <div class="remediation-links-grid">${remCards}</div>
      </div>

      ${
        fc.practitionerNote
          ? `
        <div class="annex-block">
          <h4 class="annex-subhead">4. Forensic &amp; IKS Practitioner Note</h4>
          <div class="commentary-box">
            <div class="commentary-author">Practitioner Perspective · Felipe Martins Gama</div>
            <p class="commentary-text">${linkifyControlIds(fc.practitionerNote)}</p>
          </div>
        </div>
      `
          : ''
      }
    `;
  }

  function renderOutsourcingAnnex() {
    const reg = (DEEPDIVES && DEEPDIVES.outsourcingRegister) || null;
    if (!reg) {
      return `<div class="empty-state"><p class="empty-title">Outsourcing register unavailable.</p></div>`;
    }

    const sm = reg.summaryMetrics || {};
    const allRows = safeArray(reg.rows);

    const uniqueClasses = Array.from(
      new Set(allRows.map(r => r.classification).filter(Boolean))
    );
    const uniqueRisks = ['High', 'Moderate', 'Low'].filter(level =>
      allRows.some(r => r.riskFlag === level)
    );

    const filteredRows = allRows.filter(row => {
      if (
        state.outsourcingClassFilter !== 'all' &&
        row.classification !== state.outsourcingClassFilter
      ) {
        return false;
      }
      if (state.outsourcingRiskFilter !== 'all' && row.riskFlag !== state.outsourcingRiskFilter) {
        return false;
      }
      return true;
    });

    const isFiltered =
      state.outsourcingClassFilter !== 'all' || state.outsourcingRiskFilter !== 'all';

    const rowsHtml = filteredRows
      .map(row => {
        const classPill = getAnnexStatusClass(row.classification);
        const exitPill = getAnnexStatusClass(row.exitStrategy);
        const riskPill = getAnnexStatusClass(row.riskFlag);
        const regs = safeArray(row.regulations)
          .map(r => `<span class="reg-tag">${escapeHtml(r)}</span>`)
          .join('');

        return `
          <tr>
            <td>
              <div class="rcm-id">${escapeHtml(row.vendorId)} · ${escapeHtml(row.name)}</div>
              <div class="rcm-process">${escapeHtml(row.serviceCategory)}</div>
              <div class="design-meta-sub">${escapeHtml(row.entityServed)} · ${escapeHtml(row.country)} (${escapeHtml(row.tier)})</div>
            </td>
            <td>
              <span class="result-badge ${classPill}">${escapeHtml(row.classification)}</span>
              <div class="tag-list" style="margin-top:6px;">${regs}</div>
            </td>
            <td class="mono" style="white-space:nowrap;">
              <div style="font-weight:600;">${escapeHtml(formatEurValue(row.annualSpendEur))}</div>
              <div class="design-meta-sub">RFI Score: ${escapeHtml(row.rfiScore)}</div>
            </td>
            <td>
              <div style="font-size:0.8rem;margin-bottom:5px;">${escapeHtml(row.subOutsourcing)}</div>
              <span class="result-badge ${exitPill}">Exit: ${escapeHtml(row.exitStrategy)}</span>
            </td>
            <td>
              <span class="result-badge ${riskPill}" style="margin-bottom:5px;">Risk: ${escapeHtml(row.riskFlag)}</span>
              <div style="font-size:0.8rem;color:var(--ink-secondary);line-height:1.45;">${linkifyControlIds(row.auditFinding)}</div>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="annex-head-row">
        <div>
          <div class="section-index mono">ANNEX B · MARISK AT 9 · DORA · LKSG REGISTER</div>
          <h3 class="annex-title">Outsourcing &amp; Supply-Chain Due Diligence Register (Auslagerungsregister)</h3>
        </div>
      </div>

      <div class="annex-kpi-strip">
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">Assessed Third Parties</div>
          <div class="annex-kpi-val">${escapeHtml(sm.totalVendors ?? allRows.length)}</div>
        </div>
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">Material Outsourcing (AT 9)</div>
          <div class="annex-kpi-val">${escapeHtml(sm.materialAT9 ?? '—')}</div>
        </div>
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">LkSG Priority Suppliers</div>
          <div class="annex-kpi-val">${escapeHtml(sm.lksgHighPriority ?? '—')}</div>
        </div>
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">Open Exit-Strategy Gaps</div>
          <div class="annex-kpi-val">${escapeHtml(sm.openExitGaps ?? '—')}</div>
        </div>
      </div>

      <div class="annex-filter-bar">
        <div class="annex-filter-inputs">
          <div class="filter-field">
            <label for="annexOutClassSelect">Classification</label>
            <select id="annexOutClassSelect">
              <option value="all">All Classifications (${uniqueClasses.length})</option>
              ${uniqueClasses
                .map(
                  c =>
                    `<option value="${escapeHtml(c)}" ${state.outsourcingClassFilter === c ? 'selected' : ''}>${escapeHtml(c)}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="filter-field">
            <label for="annexOutRiskSelect">Risk Flag</label>
            <select id="annexOutRiskSelect">
              <option value="all">All Risk Flags</option>
              ${uniqueRisks
                .map(
                  r =>
                    `<option value="${escapeHtml(r)}" ${state.outsourcingRiskFilter === r ? 'selected' : ''}>${escapeHtml(r)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>
        <div class="filter-status">
          <span class="mono">Showing ${filteredRows.length} of ${allRows.length} vendors</span>
          ${isFiltered ? `<button type="button" class="btn-subtle" id="resetAnnexOutBtn">Reset Filter</button>` : ''}
        </div>
      </div>

      <div class="annex-table-frame">
        <div class="table-scroll">
          <table class="data-table compact-table" aria-label="Outsourcing and LkSG supplier register">
            <thead>
              <tr>
                <th scope="col">Vendor &amp; Scope</th>
                <th scope="col">Classification &amp; Regs</th>
                <th scope="col">Spend &amp; RFI</th>
                <th scope="col">Sub-Outsourcing &amp; Exit</th>
                <th scope="col">Risk Flag &amp; Audit Finding</th>
              </tr>
            </thead>
            <tbody>
              ${
                rowsHtml ||
                `<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--slate);">No third parties match the selected filter criteria.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderAiAnnex() {
    const ai = (DEEPDIVES && DEEPDIVES.aiInventory) || null;
    if (!ai) {
      return `<div class="empty-state"><p class="empty-title">AI system inventory unavailable.</p></div>`;
    }

    const sm = ai.summaryMetrics || {};
    const allSystems = safeArray(ai.systems);

    const uniqueClasses = Array.from(
      new Set(allSystems.map(s => s.euAiActClass).filter(Boolean))
    );
    const uniqueStatuses = Array.from(
      new Set(allSystems.map(s => s.status).filter(Boolean))
    );

    const filteredSystems = allSystems.filter(sys => {
      if (state.aiClassFilter !== 'all' && sys.euAiActClass !== state.aiClassFilter) {
        return false;
      }
      if (state.aiStatusFilter !== 'all' && sys.status !== state.aiStatusFilter) {
        return false;
      }
      return true;
    });

    const isFiltered = state.aiClassFilter !== 'all' || state.aiStatusFilter !== 'all';

    const rowsHtml = filteredSystems
      .map(sys => {
        const classBadge = getAnnexStatusClass(sys.euAiActClass);
        const statusBadge = getAnnexStatusClass(sys.status);
        return `
          <tr>
            <td>
              <div class="rcm-id">${escapeHtml(sys.systemId)} · ${escapeHtml(sys.name)}</div>
              <div class="rcm-process">${escapeHtml(sys.businessUnit)}</div>
              <div class="design-meta-sub">${escapeHtml(sys.integrationType)}</div>
            </td>
            <td style="font-size:0.81rem;line-height:1.45;">${escapeHtml(sys.useCase)}</td>
            <td>
              <span class="result-badge ${classBadge}">${escapeHtml(sys.euAiActClass)}</span>
            </td>
            <td style="font-size:0.8rem;line-height:1.45;">
              <div style="margin-bottom:4px;"><strong>GDPR / InfoSec:</strong> ${escapeHtml(sys.gdprAndSecurity)}</div>
              <div style="color:var(--slate);"><strong>Human Oversight:</strong> ${escapeHtml(sys.humanOversight)}</div>
            </td>
            <td>
              <span class="result-badge ${statusBadge}" style="margin-bottom:5px;">${escapeHtml(sys.status)}</span>
              <div style="font-size:0.8rem;color:var(--ink-secondary);line-height:1.45;">${linkifyControlIds(sys.auditNote)}</div>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="annex-head-row">
        <div>
          <div class="section-index mono">ANNEX C · EU AI ACT · DSGVO ART. 22 · ISO/IEC 42001</div>
          <h3 class="annex-title">Corporate AI System Inventory &amp; Governance Gate Register</h3>
        </div>
      </div>

      <div class="annex-kpi-strip">
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">Registered AI Systems</div>
          <div class="annex-kpi-val">${escapeHtml(sm.totalSystems ?? allSystems.length)}</div>
        </div>
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">High-Risk (Annex III)</div>
          <div class="annex-kpi-val">${escapeHtml(sm.highRiskCount ?? '—')}</div>
        </div>
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">Blocked at Governance Gate</div>
          <div class="annex-kpi-val">${escapeHtml(sm.blockedCount ?? '—')}</div>
        </div>
        <div class="annex-kpi-cell">
          <div class="delta-kpi-label">Human Oversight Coverage</div>
          <div class="annex-kpi-val">${escapeHtml(sm.humanOversightRate ?? '—')}</div>
        </div>
      </div>

      <div class="annex-filter-bar">
        <div class="annex-filter-inputs">
          <div class="filter-field">
            <label for="annexAiClassSelect">EU AI Act Classification</label>
            <select id="annexAiClassSelect">
              <option value="all">All Risk Classes (${uniqueClasses.length})</option>
              ${uniqueClasses
                .map(
                  c =>
                    `<option value="${escapeHtml(c)}" ${state.aiClassFilter === c ? 'selected' : ''}>${escapeHtml(c)}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="filter-field">
            <label for="annexAiStatusSelect">Governance Gate Status</label>
            <select id="annexAiStatusSelect">
              <option value="all">All Gate Statuses</option>
              ${uniqueStatuses
                .map(
                  s =>
                    `<option value="${escapeHtml(s)}" ${state.aiStatusFilter === s ? 'selected' : ''}>${escapeHtml(s)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>
        <div class="filter-status">
          <span class="mono">Showing ${filteredSystems.length} of ${allSystems.length} systems</span>
          ${isFiltered ? `<button type="button" class="btn-subtle" id="resetAnnexAiBtn">Reset Filter</button>` : ''}
        </div>
      </div>

      <div class="annex-table-frame">
        <div class="table-scroll">
          <table class="data-table compact-table" aria-label="Corporate AI system inventory">
            <thead>
              <tr>
                <th scope="col">System &amp; Unit</th>
                <th scope="col">Use Case</th>
                <th scope="col">EU AI Act Class</th>
                <th scope="col">GDPR, Security &amp; Oversight</th>
                <th scope="col">Gate Status &amp; Audit Note</th>
              </tr>
            </thead>
            <tbody>
              ${
                rowsHtml ||
                `<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--slate);">No AI systems match the selected filter criteria.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderOhbAnnex() {
    const ohb = (DEEPDIVES && DEEPDIVES.ohbAndPostMerger) || null;
    if (!ohb) {
      return `<div class="empty-state"><p class="empty-title">OHB workflow and post-merger tracker unavailable.</p></div>`;
    }

    const workflowsHtml = safeArray(ohb.workflows)
      .map(wf => {
        const stepsHtml = safeArray(wf.steps)
          .map(
            step => `
              <div class="swimlane-card">
                <div class="swimlane-step-top">
                  <span class="step-stamp">STEP ${escapeHtml(step.stepNo)}</span>
                  <span class="lane-tag">${escapeHtml(step.lane)}</span>
                </div>
                <p class="swimlane-activity">${escapeHtml(step.activity)}</p>
                <div class="gate-callout">
                  <span class="gate-label">Control Gate</span>
                  ${linkifyControlIds(step.controlGate)}
                </div>
                <div class="swimlane-foot">
                  <div><strong>System:</strong> ${escapeHtml(step.system)}</div>
                  <div><strong>Mitigates:</strong> ${linkifyControlIds(step.riskMitigated)}</div>
                </div>
              </div>
            `
          )
          .join('');

        return `
          <div class="workflow-sheet">
            <div class="workflow-head">
              <div>
                <div class="section-index mono">${escapeHtml(wf.flowId)} · ${escapeHtml(wf.regulationAnchor)}</div>
                <h4 class="workflow-title">${escapeHtml(wf.title)}</h4>
              </div>
              <div class="workflow-meta mono">${escapeHtml(wf.owner)} · ${escapeHtml(wf.version)}</div>
            </div>
            <div class="swimlane-grid">${stepsHtml}</div>
          </div>
        `;
      })
      .join('');

    const pmt = ohb.postMergerTracker || {};
    const totalFlags = Number(pmt.totalFlags) || 0;
    const closedFlags = Number(pmt.closedFlags) || 0;
    const closedPct = totalFlags > 0 ? Math.round((closedFlags / totalFlags) * 100) : 0;

    const workstreamRows = safeArray(pmt.workstreams)
      .map(ws => {
        const statusCls = getAnnexStatusClass(ws.status);
        return `
          <tr>
            <td class="mono" style="white-space:nowrap;font-weight:600;">${escapeHtml(ws.id)}</td>
            <td style="font-weight:600;">${escapeHtml(ws.workstream)}</td>
            <td class="mono" style="white-space:nowrap;">${escapeHtml(ws.redClosed)} / ${escapeHtml(ws.redTotal)} closed</td>
            <td class="mono" style="white-space:nowrap;">${escapeHtml(ws.yellowClosed)} / ${escapeHtml(ws.yellowTotal)} closed</td>
            <td>
              <div>${linkifyControlIds(ws.keyDeliverable)}</div>
              <div class="design-meta-sub">${linkifyControlIds(ws.evidenceRef)}</div>
            </td>
            <td><span class="result-badge ${statusCls}">${escapeHtml(ws.status)}</span></td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="annex-head-row">
        <div>
          <div class="section-index mono">ANNEX D · ORGANISATIONSHANDBUCH (OHB) &amp; POST-DEAL INTEGRATION</div>
          <h3 class="annex-title">Target BPMN Control Workflows &amp; 100-Day Post-Acquisition Remediation</h3>
        </div>
      </div>

      <div class="annex-block" style="margin-top:4px;">
        <h4 class="annex-subhead">1. BPMN 2.0 Target Process &amp; Control Gate Specifications</h4>
        ${workflowsHtml}
      </div>

      <div class="annex-block">
        <h4 class="annex-subhead">2. 100-Day Post-Acquisition Due Diligence Flag Tracker</h4>
        <div class="pmi-header-bar">
          <div class="pmi-headline">${escapeHtml(pmt.headline || '100-Day Post-Merger Remediation Status')}</div>
          <div class="pmi-progress-wrap">
            <span class="mono" style="font-size:0.78rem;font-weight:600;color:var(--forest);">${closedFlags} / ${totalFlags} Flags Closed (${closedPct}%)</span>
            <div class="pmi-progress-track" aria-hidden="true">
              <div class="pmi-progress-fill" style="width:${closedPct}%"></div>
            </div>
          </div>
        </div>
        <div class="annex-table-frame" style="border-top-left-radius:0;border-top-right-radius:0;">
          <div class="table-scroll">
            <table class="data-table compact-table" aria-label="100-day post-acquisition flag remediation ledger">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Workstream</th>
                  <th scope="col">Red Flags</th>
                  <th scope="col">Yellow Flags</th>
                  <th scope="col">Key Deliverable &amp; Evidence Ref</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>${workstreamRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function bindAnnexFilterEvents() {
    const outClassSelect = document.getElementById('annexOutClassSelect');
    if (outClassSelect) {
      outClassSelect.addEventListener('change', () => {
        state.outsourcingClassFilter = outClassSelect.value;
        renderAnnexes();
      });
    }

    const outRiskSelect = document.getElementById('annexOutRiskSelect');
    if (outRiskSelect) {
      outRiskSelect.addEventListener('change', () => {
        state.outsourcingRiskFilter = outRiskSelect.value;
        renderAnnexes();
      });
    }

    const resetOutBtn = document.getElementById('resetAnnexOutBtn');
    if (resetOutBtn) {
      resetOutBtn.addEventListener('click', () => {
        state.outsourcingClassFilter = 'all';
        state.outsourcingRiskFilter = 'all';
        renderAnnexes();
      });
    }

    const aiClassSelect = document.getElementById('annexAiClassSelect');
    if (aiClassSelect) {
      aiClassSelect.addEventListener('change', () => {
        state.aiClassFilter = aiClassSelect.value;
        renderAnnexes();
      });
    }

    const aiStatusSelect = document.getElementById('annexAiStatusSelect');
    if (aiStatusSelect) {
      aiStatusSelect.addEventListener('change', () => {
        state.aiStatusFilter = aiStatusSelect.value;
        renderAnnexes();
      });
    }

    const resetAiBtn = document.getElementById('resetAnnexAiBtn');
    if (resetAiBtn) {
      resetAiBtn.addEventListener('click', () => {
        state.aiClassFilter = 'all';
        state.aiStatusFilter = 'all';
        renderAnnexes();
      });
    }
  }

  function renderAnnexes() {
    const tablist = document.getElementById('annexTablist');
    const panel = document.getElementById('panel-annex');
    if (!panel) return;

    if (tablist) {
      tablist.querySelectorAll('.annex-tab').forEach(btn => {
        const isActive = btn.dataset.annexTab === state.activeAnnexTab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.setAttribute('tabindex', isActive ? '0' : '-1');
        if (isActive && btn.id) {
          panel.setAttribute('aria-labelledby', btn.id);
        }
      });
    }

    if (!DEEPDIVES) {
      panel.innerHTML = `
        <div class="empty-state">
          <p class="empty-title">Operational workpaper annexes dataset not loaded.</p>
          <p class="empty-desc">Ensure data/klimawerk-deepdives.js is available alongside data/klimawerk-data.js.</p>
        </div>
      `;
      return;
    }

    if (state.activeAnnexTab === 'outsourcing') {
      panel.innerHTML = renderOutsourcingAnnex();
    } else if (state.activeAnnexTab === 'ai') {
      panel.innerHTML = renderAiAnnex();
    } else if (state.activeAnnexTab === 'ohb') {
      panel.innerHTML = renderOhbAnnex();
    } else {
      panel.innerHTML = renderForensicAnnex();
    }

    bindAnnexFilterEvents();
  }

  function showDataError(message) {
    const banner = document.getElementById('dataErrorBanner');
    if (!banner) return;
    banner.hidden = false;
    banner.innerHTML = `<div class="error-banner" role="alert">${escapeHtml(message)}</div>`;
  }

  /* =========================================================
     BOOTSTRAP
     ========================================================= */
  function init() {
    if (typeof window === 'undefined' || !window.GRC_DATA) {
      showDataError(
        'Workpaper dataset (data/klimawerk-data.js) could not be loaded. Verify that data/klimawerk-data.js is present and loaded before app.js.'
      );
      return;
    }

    DATA = window.GRC_DATA;
    DEEPDIVES = window.GRC_DEEPDIVES || null;
    PILLAR_BY_ID = new Map(safeArray(DATA.pillars).map(p => [Number(p.id), p]));

    const controls = safeArray(DATA.controls);
    CONTROL_IDS_SET = new Set(controls.map(c => String(c.id || '').trim()).filter(Boolean));
    if (controls.length > 0) {
      state.selectedControlId = controls[0].id;
    }

    renderDossierHeader();
    initExecutiveBriefing();
    renderCompanySnapshot();
    populateFilterDropdowns();
    bindEvents();
    syncFilterInputs();
    updateAllViews();
    renderAnnexes();
    renderDeBridge();
    renderTrackRecord();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
