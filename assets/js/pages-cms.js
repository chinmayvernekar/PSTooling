/**
 * Pages CMS JSON Loader & DOM Hydrator.
 * Loads assets/data/settings.json and the active page's JSON file over HTTP/HTTPS
 * (e.g. GitHub Pages or localhost) and updates all images, carousels, portfolio grids,
 * and configurable text while preserving static HTML fallbacks when opened via file://.
 */
(function () {
  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const escLines = (str) => esc(str).replace(/\r?\n/g, '<br>');

  function resolveImgPath(src) {
    if (!src || typeof src !== 'string') return null;
    const trimmed = src.trim();
    if (!trimmed) return null;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return trimmed.replace(/^\/+/, '');
  }

  function setImg(imgEl, src, alt) {
    if (!imgEl) return;
    const resolved = resolveImgPath(src);
    if (resolved) imgEl.src = resolved;
    if (typeof alt === 'string') imgEl.alt = alt;
  }

  function setHeroBg(selector, src) {
    const el = document.querySelector(selector);
    const resolved = resolveImgPath(src);
    if (!el || !resolved) return;
    const absUrl = new URL(resolved, location.href).href;
    el.style.setProperty('--hero-bg', `url("${absUrl}")`);
  }

  function setText(selector, value, root = document) {
    if (value === undefined || value === null || value === '') return;
    const el = typeof selector === 'string' ? root.querySelector(selector) : selector;
    if (el) el.textContent = value;
  }

  function setEyebrow(selector, value, root = document) {
    if (!value) return;
    const el = typeof selector === 'string' ? root.querySelector(selector) : selector;
    if (el) el.innerHTML = `<span></span> ${esc(value)}`;
  }

  function setSplitHeadline(selector, prefix, accent, root = document) {
    if (!prefix && !accent) return;
    const el = typeof selector === 'string' ? root.querySelector(selector) : selector;
    if (!el) return;
    const p = prefix ? escLines(prefix) + (/\n\s*$/.test(prefix) ? '' : ' ') : '';
    const a = accent ? `<em>${escLines(accent)}</em>` : '';
    el.innerHTML = `${p}${a}`;
  }

  function setLinkWithArrow(selector, label, arrow = '→', root = document) {
    if (!label) return;
    const el = typeof selector === 'string' ? root.querySelector(selector) : selector;
    if (el) el.innerHTML = `${esc(label)} <span>${esc(arrow)}</span>`;
  }

  function getPageKey() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (file === '' || file === 'index.html') return 'home';
    if (file === 'about.html') return 'about';
    if (file === 'services.html') return 'services';
    if (file === 'infrastructure.html') return 'infrastructure';
    if (file === 'materials.html') return 'materials';
    if (file === 'portfolio.html') return 'portfolio';
    if (file === 'portfolio-category.html') return 'portfolioCategory';
    if (file === 'contact.html') return 'contact';
    return 'home';
  }

  async function fetchJson(relPath) {
    const res = await fetch(relPath, {cache: 'no-cache'});
    if (!res.ok) throw new Error(`HTTP ${res.status} loading ${relPath}`);
    return res.json();
  }

  function hydrateSettings(s) {
    if (!s) return;
    const logoUrl = resolveImgPath(s.logo);
    if (logoUrl) {
      document.querySelectorAll('.brand-mark img').forEach((img) => {
        img.src = logoUrl;
      });
    }
    if (s.brandTitle) {
      document.querySelectorAll('.brand-title').forEach((el) => (el.textContent = s.brandTitle));
    }
    if (s.brandSub) {
      document.querySelectorAll('.brand-sub').forEach((el) => (el.textContent = s.brandSub));
    }
    if (s.brandTagline) {
      document.querySelectorAll('.brand-tagline').forEach((el) => (el.textContent = s.brandTagline));
    }
    if (s.headerCtaLabel) {
      const cta = document.querySelector('.site-nav > a.button');
      if (cta) cta.innerHTML = `${esc(s.headerCtaLabel)} <span>↗</span>`;
    }
    if (s.email) {
      window.SITE_CONTACT_EMAIL = s.email;
    }

    const footerCols = document.querySelectorAll('.site-footer .footer-grid > div');
    const connectCol = footerCols[2];
    if (connectCol && (s.email || (s.phones && s.phones.length) || s.address)) {
      const label = connectCol.querySelector('.footer-label')?.outerHTML || '<p class="footer-label">Connect</p>';
      const emailLink = s.email ? `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>` : '';
      const phoneLinks = (s.phones || [])
        .map((p) => `<a href="tel:${esc(p.replace(/[^+\d]/g, ''))}">${esc(p)}</a>`)
        .join('');
      const addr = s.address ? `<span>${esc(s.address)}</span>` : '';
      connectCol.innerHTML = `${label}${emailLink}${phoneLinks}${addr}`;
    }

    if (s.copyrightText) {
      setText('.footer-bottom span', s.copyrightText);
    }
  }

  function hydrateHome(p) {
    if (!p) return;
    setEyebrow('.hero-content .eyebrow', p.heroEyebrow);
    setSplitHeadline('.hero-content h1', p.heroHeadlinePrefix, p.heroHeadlineAccent);
    setText('.hero-copy', p.heroCopy);
    setImg(document.querySelector('.hero-visual img'), p.heroImage);
    setText('.hero-visual .visual-label', p.heroVisualLabel);
    if (p.heroBadgeNumber || p.heroBadgeText) {
      const badge = document.querySelector('.visual-badge');
      if (badge) {
        badge.innerHTML = `<span>${esc(p.heroBadgeNumber || '01')}</span><b>${escLines(p.heroBadgeText || '')}</b>`;
      }
    }
    if (Array.isArray(p.heroMetrics) && p.heroMetrics.length) {
      const wrap = document.querySelector('.hero-metrics');
      if (wrap) {
        wrap.innerHTML = p.heroMetrics
          .map((m) => `<div><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`)
          .join('');
      }
    }

    setText('.capability-kicker-col .section-kicker', p.capKicker);
    setText('.capability-meta', p.capMeta);
    setSplitHeadline('.capability-intro .split-heading h2', p.capHeadlinePrefix, p.capHeadlineAccent);
    setText('.capability-intro .split-heading > div:last-child > p', p.capIntro);
    if (Array.isArray(p.capabilityCards) && p.capabilityCards.length) {
      const cards = document.querySelectorAll('.capability-intro .service-card');
      p.capabilityCards.forEach((c, idx) => {
        const card = cards[idx];
        if (!card) return;
        if (c.link) card.setAttribute('href', c.link);
        setText('.number', c.number, card);
        const h3 = card.querySelector('h3');
        if (h3 && c.title) h3.innerHTML = escLines(c.title);
        setText('p', c.description, card);
      });
    }

    setText('.statement .section-kicker', p.statementKicker);
    setSplitHeadline('.statement h2', p.statementHeadlinePrefix, p.statementHeadlineAccent);
    setText('.statement p:not(.section-kicker)', p.statementCopy);
    setLinkWithArrow('.statement .button', p.statementButtonLabel, '→');

    setText('.workflow-kicker-col .section-kicker', p.workflowKicker);
    setText('.workflow-meta', p.workflowMeta);
    setSplitHeadline('.workflow h2', p.workflowHeadlinePrefix, p.workflowHeadlineAccent);
    if (Array.isArray(p.workflowSteps) && p.workflowSteps.length) {
      const steps = document.querySelectorAll('.workflow .process-step');
      p.workflowSteps.forEach((s, idx) => {
        const step = steps[idx];
        if (!step) return;
        setText('.process-num', s.number, step);
        setText('h3', s.title, step);
        setText('p', s.description, step);
        setText('.process-foot', s.foot, step);
      });
    }

    setImg(document.querySelector('.proof-image img'), p.proofImage, p.proofImageAlt);
    setText('.proof-image span', p.proofTag);
    setText('.proof-copy .section-kicker', p.proofKicker);
    setSplitHeadline('.proof-copy h2', p.proofHeadlinePrefix, p.proofHeadlineAccent);
    setText('.proof-copy p:not(.section-kicker)', p.proofCopy);
    if (Array.isArray(p.proofBullets) && p.proofBullets.length) {
      const ul = document.querySelector('.proof-copy .check-list');
      if (ul) ul.innerHTML = p.proofBullets.map((b) => `<li>${esc(b)}</li>`).join('');
    }

    setText('.cta-band p', p.ctaText);
    setLinkWithArrow('.cta-band a', p.ctaButtonLabel, '↗');
  }

  function hydrateAbout(p) {
    if (!p) return;
    setHeroBg('.page-hero--about', p.heroImage);
    setEyebrow('.page-hero .eyebrow', p.heroEyebrow);
    setSplitHeadline('.page-hero h1', p.heroHeadlinePrefix, p.heroHeadlineAccent);
    setText('.page-hero .container > p:last-child', p.heroSubtitle);

    setText('.about-story .section-kicker', p.storyKicker);
    setSplitHeadline('.about-story h2', p.storyHeadlinePrefix, p.storyHeadlineAccent);
    if (Array.isArray(p.storyParagraphs) && p.storyParagraphs.length) {
      const wrap = document.querySelector('.about-story .long-copy');
      if (wrap) wrap.innerHTML = p.storyParagraphs.map((txt) => `<p>${esc(txt)}</p>`).join('');
    }

    setText('.values-head .section-kicker', p.valuesKicker);
    setSplitHeadline('.values-head h2', p.valuesHeadlinePrefix, p.valuesHeadlineAccent);
    setText('.values-intro', p.valuesIntro);
    if (Array.isArray(p.valuesCards) && p.valuesCards.length) {
      const cards = document.querySelectorAll('.values-grid .value-card');
      p.valuesCards.forEach((v, idx) => {
        const card = cards[idx];
        if (!card) return;
        setText('.value-num', v.number, card);
        setText('h3', v.title, card);
        setText('p:not(.value-foot)', v.description, card);
        setText('.value-foot', v.foot, card);
      });
    }

    setText('.mission-banner .section-kicker', p.missionKicker);
    setText('.mission-banner blockquote', p.missionQuote);
    setText('.mission-banner p:last-child', p.missionSubtext);

    setText('.timeline-head .section-kicker', p.timelineKicker);
    setSplitHeadline('.timeline-head h2', p.timelineHeadlinePrefix, p.timelineHeadlineAccent);
    setText('.timeline-span', p.timelineSpan);
    if (Array.isArray(p.timelineMilestones) && p.timelineMilestones.length) {
      const wrap = document.querySelector('.timeline');
      if (wrap) {
        wrap.innerHTML = p.timelineMilestones
          .map(
            (m) => `
          <article class="timeline-step${m.isCurrent ? ' timeline-step--current' : ''}">
            <div class="timeline-node" aria-hidden="true"><span></span></div>
            <div class="timeline-card">
              <div class="timeline-meta">
                <span class="timeline-year">${esc(m.year)}</span>
                <span class="timeline-index">${esc(m.indexLabel)}</span>
              </div>
              <h3>${esc(m.title)}</h3>
              <p>${esc(m.description)}</p>
              <div class="timeline-tags">${(m.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
          </article>`,
          )
          .join('');
      }
    }

    setText('.cta-band p', p.ctaText);
    setLinkWithArrow('.cta-band a', p.ctaButtonLabel, '↗');
  }

  function hydrateServices(p) {
    if (!p) return;
    setEyebrow('.services-hero-copy .eyebrow', p.heroEyebrow);
    setSplitHeadline('.services-hero-copy h1', p.heroHeadlinePrefix, p.heroHeadlineAccent);
    setText('.services-hero-copy > p:last-child', p.heroSubtitle);
    const barSpans = document.querySelectorAll('.services-hero-visual .visual-bar span');
    if (barSpans[0] && p.heroVisualBarLeft) barSpans[0].textContent = p.heroVisualBarLeft;
    if (barSpans[1] && p.heroVisualBarRight) barSpans[1].textContent = p.heroVisualBarRight;
    setImg(document.querySelector('.services-hero-visual img'), p.heroVisualImage);

    if (Array.isArray(p.sections) && p.sections.length) {
      const container = document.querySelector('.service-detail-list .container');
      if (container) {
        container.innerHTML = p.sections
          .map((sec, idx) => {
            const slides = Array.isArray(sec.slides) ? sec.slides : [];
            const totalStr = String(Math.max(slides.length, 1)).padStart(2, '0');
            const firstCaption = slides[0]?.caption || '';
            const slidesHtml = slides
              .map((sl) => {
                const url = resolveImgPath(sl.image) || '';
                return `<div class="carousel-slide" data-caption="${esc(sl.caption || '')}"><img src="${esc(url)}" alt="${esc(sl.alt || sec.title || '')}"></div>`;
              })
              .join('');

            const pre = sec.headlinePrefix
              ? escLines(sec.headlinePrefix) + (/\n\s*$/.test(sec.headlinePrefix) ? '' : ' ')
              : '';
            const acc = sec.headlineAccent ? `<em>${escLines(sec.headlineAccent)}</em>` : '';

            return `
            <article id="${esc(sec.anchorId || `service-${idx + 1}`)}" class="service-detail service-detail--lead">
              <div class="detail-number">${esc(sec.number || String(idx + 1).padStart(2, '0'))}</div>
              <div>
                <p class="section-kicker${idx === 0 ? ' section-kicker--lead' : ''}">${esc(sec.title)}</p>
                <h2>${pre}${acc}</h2>
              </div>
              <div>
                <p>${esc(sec.description || '')}</p>
                <ul class="check-list">${(sec.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
              </div>
              <figure class="service-media service-media--design" data-carousel aria-roledescription="carousel" aria-label="${esc(sec.title || 'Service')} gallery">
                <div class="media-bar"><span>${esc(sec.barLeft || '')}</span><span class="media-bar-meta"><span>${esc(sec.barRight || '')}</span><span class="carousel-counter" data-carousel-counter>01 / ${totalStr}</span></span></div>
                <div class="carousel-viewport">
                  <div class="carousel-track" data-carousel-track>${slidesHtml}</div>
                  <button class="carousel-btn carousel-btn--prev" type="button" data-carousel-prev aria-label="Previous image"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5"/></svg></button>
                  <button class="carousel-btn carousel-btn--next" type="button" data-carousel-next aria-label="Next image"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg></button>
                </div>
                <figcaption class="carousel-footer"><span class="carousel-caption" data-carousel-caption>${esc(firstCaption)}</span><div class="carousel-dots" data-carousel-dots role="tablist" aria-label="Choose slide"></div></figcaption>
              </figure>
            </article>`;
          })
          .join('');

        if (typeof window.initServiceCarousels === 'function') {
          window.initServiceCarousels();
        }
      }
    }

    setText('.results-strip .section-kicker', p.resultsKicker);
    if (Array.isArray(p.resultsStats) && p.resultsStats.length) {
      const grid = document.querySelector('.results-grid');
      if (grid) {
        grid.innerHTML = p.resultsStats
          .map((r) => `<div><strong>${esc(r.value)}</strong><span>${esc(r.label)}</span></div>`)
          .join('');
      }
    }

    setText('.cta-band p', p.ctaText);
    setLinkWithArrow('.cta-band a', p.ctaButtonLabel, '↗');
  }

  function hydrateInfrastructure(p) {
    if (!p) return;
    setHeroBg('.page-hero--infra', p.heroImage);
    setEyebrow('.page-hero .eyebrow', p.heroEyebrow);
    setSplitHeadline('.page-hero h1', p.heroHeadlinePrefix, p.heroHeadlineAccent);
    setText('.page-hero .container > p:last-child', p.heroSubtitle);

    setText('.infra-kicker-col .section-kicker', p.introKicker);
    setText('.infra-meta', p.introMeta);
    setSplitHeadline('.equipment-intro h2', p.introHeadlinePrefix, p.introHeadlineAccent);
    setText('.equipment-intro .split-heading > div:last-child > p', p.introCopy);

    if (Array.isArray(p.metrics) && p.metrics.length) {
      const wrap = document.querySelector('.infra-metrics');
      if (wrap) {
        wrap.innerHTML = p.metrics
          .map(
            (m) => `
          <div class="infra-metric">
            <span>${esc(m.label)}</span>
            <strong>${esc(m.value)}</strong>
            <small>${esc(m.subtext)}</small>
          </div>`,
          )
          .join('');
      }
    }

    const tblSpans = document.querySelectorAll('.table-bar span');
    if (tblSpans[0] && p.tableBarLeft) tblSpans[0].textContent = p.tableBarLeft;
    if (tblSpans[1] && p.tableBarRight) tblSpans[1].textContent = p.tableBarRight;

    if (Array.isArray(p.equipmentRows) && p.equipmentRows.length) {
      const tbody = document.querySelector('.infra-table-wrap tbody');
      if (tbody) {
        tbody.innerHTML = p.equipmentRows
          .map(
            (r) => `
          <tr>
            <td><strong>${esc(r.machine)}</strong></td>
            <td>${esc(r.make)}</td>
            <td class="mono-cell">${esc(r.travel || '—')}</td>
            <td class="mono-cell">${esc(r.tableSize || '—')}</td>
            <td class="mono-cell">${esc(r.spindle || '—')}</td>
            <td><span class="qty-pill">${esc(r.qty)}</span></td>
            <td>${esc(r.application)}</td>
          </tr>`,
          )
          .join('');
      }
    }

    if (Array.isArray(p.supportEquipment) && p.supportEquipment.length) {
      const sup = document.querySelector('.support-equipment');
      if (sup) sup.innerHTML = p.supportEquipment.map((item) => `<span>${esc(item)}</span>`).join('');
    }

    setText('.machine-feature .section-kicker', p.controlKicker);
    setSplitHeadline('.machine-feature h2', p.controlHeadlinePrefix, p.controlHeadlineAccent);
    setText('.machine-feature .feature-grid p:not(.section-kicker)', p.controlCopy);
    if (Array.isArray(p.controlPills) && p.controlPills.length) {
      const pills = document.querySelector('.control-pills');
      if (pills) pills.innerHTML = p.controlPills.map((t) => `<span>${esc(t)}</span>`).join('');
    }
    const mBarSpans = document.querySelectorAll('.machine-image .media-bar span');
    if (mBarSpans[0] && p.machineBarLeft) mBarSpans[0].textContent = p.machineBarLeft;
    if (mBarSpans[1] && p.machineBarRight) mBarSpans[1].textContent = p.machineBarRight;
    setImg(document.querySelector('.machine-stage img'), p.machineImage, p.machineImageAlt);
    const mCapSpans = document.querySelectorAll('.machine-caption span');
    if (mCapSpans[0] && p.machineCaptionLeft) mCapSpans[0].textContent = p.machineCaptionLeft;
    if (mCapSpans[1] && p.machineCaptionRight) mCapSpans[1].textContent = p.machineCaptionRight;

    if (Array.isArray(p.galleryCards) && p.galleryCards.length) {
      const cards = document.querySelectorAll('.equipment-gallery .gallery-card');
      p.galleryCards.forEach((g, idx) => {
        const card = cards[idx];
        if (!card) return;
        const spans = card.querySelectorAll('.media-bar span');
        if (spans[0] && g.barLeft) spans[0].textContent = g.barLeft;
        if (spans[1] && g.barRight) spans[1].textContent = g.barRight;
        setImg(card.querySelector('img'), g.image, g.alt);
        setText('figcaption', g.caption, card);
      });
    }

    setText('.infra-dark-head .section-kicker', p.surfaceKicker);
    setText('.infra-meta--dark', p.surfaceMeta);
    setSplitHeadline('.infra-dark-head h2', p.surfaceHeadlinePrefix, p.surfaceHeadlineAccent);
    if (Array.isArray(p.surfaceCards) && p.surfaceCards.length) {
      const cards = document.querySelectorAll('.control-features .control-card');
      p.surfaceCards.forEach((c, idx) => {
        const card = cards[idx];
        if (!card) return;
        setText('.control-num', c.number, card);
        setText('h3', c.title, card);
        setText('p', c.description, card);
        setText('.control-foot', c.foot, card);
      });
    }

    setText('.cta-band p', p.ctaText);
    setLinkWithArrow('.cta-band a', p.ctaButtonLabel, '↗');
  }

  function hydrateMaterials(p) {
    if (!p) return;
    setHeroBg('.page-hero--materials', p.heroImage);
    setEyebrow('.page-hero .eyebrow', p.heroEyebrow);
    setSplitHeadline('.page-hero h1', p.heroHeadlinePrefix, p.heroHeadlineAccent);
    setText('.page-hero .container > p:last-child', p.heroSubtitle);

    setText('.material-intro .section-kicker', p.introKicker);
    setSplitHeadline('.material-intro h2', p.introHeadlinePrefix, p.introHeadlineAccent);
    setText('.material-intro .split-heading > div > p', p.introCopy);

    const barSpans = document.querySelectorAll('.table-bar span');
    if (barSpans[0] && p.tableBarLeft) barSpans[0].textContent = p.tableBarLeft;
    if (barSpans[1] && p.tableBarRight) barSpans[1].textContent = p.tableBarRight;

    if (Array.isArray(p.comparisonRows) && p.comparisonRows.length) {
      const tbody = document.querySelector('.material-table tbody');
      if (tbody) {
        tbody.innerHTML = p.comparisonRows
          .map(
            (r) => `
          <tr>
            <td><strong>${esc(r.property)}</strong></td>
            <td>${esc(r.din12311)}</td>
            <td>${esc(r.din12312)}</td>
            <td>${esc(r.din12738)}</td>
          </tr>`,
          )
          .join('');
      }
    }

    setText('.material-cards .section-kicker', p.cardsKicker);
    if (Array.isArray(p.materialCards) && p.materialCards.length) {
      const cards = document.querySelectorAll('.material-card');
      p.materialCards.forEach((c, idx) => {
        const card = cards[idx];
        if (!card) return;
        setText('.material-grade', c.grade, card);
        setText('h3', c.title, card);
        setText('p', c.description, card);
        setText('.material-tag', c.tag, card);
      });
    }

    setText('.material-callout .section-kicker', p.calloutKicker);
    setSplitHeadline('.material-callout h2', p.calloutHeadlinePrefix, p.calloutHeadlineAccent);
    setText('.material-callout p:not(.section-kicker)', p.calloutCopy);
    setLinkWithArrow('.material-callout .button', p.calloutButtonLabel, '→');
  }

  function hydratePortfolio(p) {
    if (!p) return;
    setHeroBg('.page-hero--portfolio', p.heroImage);
    setEyebrow('.page-hero .eyebrow', p.heroEyebrow);
    setSplitHeadline('.page-hero h1', p.heroHeadlinePrefix, p.heroHeadlineAccent);
    setText('.page-hero .container > p:last-child', p.heroSubtitle);
    setText('.portfolio-category-section .section-kicker', p.sectorKicker);
    setText('.portfolio-intro .section-kicker', p.introKicker);
    setSplitHeadline('.portfolio-intro h2', p.introHeadlinePrefix, p.introHeadlineAccent);
    setText('.portfolio-intro .split-heading > div > p', p.introCopy);
    setText('.cta-band p', p.ctaText);
    setLinkWithArrow('.cta-band a', p.ctaButtonLabel, '↗');

    const catWrap = document.querySelector('[data-portfolio-categories]');
    if (catWrap && Array.isArray(p.categories) && p.categories.length) {
      catWrap.innerHTML = p.categories
        .map((c) => {
          const url = resolveImgPath(c.image) || '';
          return `<a class="portfolio-category" href="portfolio-category.html?category=${esc(c.id)}"><img src="${esc(url)}" alt="${esc(c.title)} project"><span><small>Portfolio</small><strong>${esc(c.title)}</strong><em>${esc(c.description || '')}</em></span></a>`;
        })
        .join('');
    }

    const gridWrap = document.querySelector('.portfolio-grid');
    if (gridWrap && Array.isArray(p.projects) && p.projects.length) {
      const catMap = Object.fromEntries((p.categories || []).map((c) => [c.id, c.title]));
      const visible = p.projects.filter((pr) => pr.showInCatalogue !== false);
      if (visible.length) {
        gridWrap.innerHTML = visible
          .map((pr) => {
            const url = resolveImgPath(pr.image) || '';
            return `<article class="portfolio-item" tabindex="0"><img src="${esc(url)}" alt="${esc(pr.alt || pr.title)}"><div><span>${esc(pr.badgeLabel || catMap[pr.category] || 'Portfolio')}</span><h2>${esc(pr.title)}</h2><p>${esc(pr.description || '')}</p></div></article>`;
          })
          .join('');
      }
    }
  }

  function hydratePortfolioCategory(p) {
    const view = document.querySelector('[data-category-view]');
    if (!view || !p || !Array.isArray(p.categories) || !p.categories.length) return;
    const requested = new URLSearchParams(location.search).get('category');
    const activeCat = p.categories.find((c) => c.id === requested) || p.categories[0];
    const items =
      Array.isArray(activeCat.gallery) && activeCat.gallery.length
        ? activeCat.gallery
        : (p.projects || []).filter((pr) => pr.category === activeCat.id);

    document.title = `${activeCat.title} Portfolio | Pro CADCAM Services`;
    view.innerHTML = `<p class="eyebrow">Portfolio</p><h1>${esc(activeCat.title)}</h1><p class="lede">Selected examples of tooling and product work from this sector.</p><div class="category-project-grid">${items
      .map((item, idx) => {
        const url = resolveImgPath(item.image) || '';
        const alt = item.alt || `${activeCat.title} project ${idx + 1}`;
        const caption = item.caption || item.title || `${activeCat.title} project`;
        return `<figure><img src="${esc(url)}" alt="${esc(alt)}"><figcaption>${esc(caption)}</figcaption></figure>`;
      })
      .join('')}</div>`;
  }

  function hydrateContact(p, settings) {
    if (p) {
      setEyebrow('.contact-hero .eyebrow', p.heroEyebrow);
      setSplitHeadline('.contact-hero h1', p.heroHeadlinePrefix, p.heroHeadlineAccent);
      setText('.contact-hero .container > p:last-child', p.heroSubtitle);
      setText('.contact-grid aside .section-kicker', p.asideKicker);
      setSplitHeadline('.contact-grid aside h2', p.asideHeadlinePrefix, p.asideHeadlineAccent);
      setText('.contact-note p', p.asideNote);
      setText('.form-head .section-kicker', p.formKicker);
      if (Array.isArray(p.serviceOptions) && p.serviceOptions.length) {
        const sel = document.querySelector('.contact-form select[name="service"]');
        if (sel) {
          sel.innerHTML =
            '<option value="" selected disabled>Select a capability</option>' +
            p.serviceOptions.map((o) => `<option>${esc(o)}</option>`).join('');
        }
      }
      setLinkWithArrow('.contact-form button[type="submit"]', p.formSubmitLabel, '↗');
      setText('.contact-form .form-status', p.formStatusNote);
    }

    if (settings) {
      const lines = document.querySelector('.contact-lines');
      const addrText = p?.locationAddress || settings.address;
      if (lines && (settings.email || (settings.phones && settings.phones.length) || addrText)) {
        const emailHtml = settings.email
          ? `<a href="mailto:${esc(settings.email)}"><span>Email</span>${esc(settings.email)}</a>`
          : '';
        const phoneHtml = (settings.phones || [])
          .map((ph) => `<a href="tel:${esc(ph.replace(/[^+\d]/g, ''))}"><span>Phone</span>${esc(ph)}</a>`)
          .join('');
        const addrHtml = addrText ? `<p><span>Location</span>${escLines(addrText)}</p>` : '';
        lines.innerHTML = `${emailHtml}${phoneHtml}${addrHtml}`;
      }
    }
  }

  async function initPagesCms() {
    if (location.protocol === 'file:') return;
    const pageKey = getPageKey();
    const dataFileMap = {
      home: 'assets/data/home.json',
      about: 'assets/data/about.json',
      services: 'assets/data/services.json',
      infrastructure: 'assets/data/infrastructure.json',
      materials: 'assets/data/materials.json',
      portfolio: 'assets/data/portfolio.json',
      portfolioCategory: 'assets/data/portfolio.json',
      contact: 'assets/data/contact.json',
    };

    try {
      const pageFile = dataFileMap[pageKey];
      const [settings, pageData] = await Promise.all([
        fetchJson('assets/data/settings.json'),
        pageFile ? fetchJson(pageFile) : Promise.resolve(null),
      ]);

      hydrateSettings(settings);
      if (pageKey === 'home') hydrateHome(pageData);
      else if (pageKey === 'about') hydrateAbout(pageData);
      else if (pageKey === 'services') hydrateServices(pageData);
      else if (pageKey === 'infrastructure') hydrateInfrastructure(pageData);
      else if (pageKey === 'materials') hydrateMaterials(pageData);
      else if (pageKey === 'portfolio') hydratePortfolio(pageData);
      else if (pageKey === 'portfolioCategory') hydratePortfolioCategory(pageData);
      else if (pageKey === 'contact') hydrateContact(pageData, settings);
    } catch (err) {
      console.warn('[Pages CMS] Falling back to static HTML content:', err);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPagesCms();
  });
})();
