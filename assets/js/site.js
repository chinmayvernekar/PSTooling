document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach(year => { year.textContent = new Date().getFullYear(); });

  const nav = document.querySelector('.site-nav');
  if (nav && !nav.querySelector('a[href="portfolio.html"]')) nav.querySelector('a[href="infrastructure.html"]')?.insertAdjacentHTML('beforebegin', '<a href="portfolio.html">Portfolio</a>');
  const servicesLink = nav?.querySelector('a[href="services.html"]');
  const isServices = servicesLink?.classList.contains('active') || location.pathname.endsWith('services.html');
  if (servicesLink && !nav.querySelector('.nav-dropdown')) {
    servicesLink.outerHTML = `<details class="nav-dropdown${isServices ? ' is-active' : ''}"><summary>Services <svg class="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg></summary><div class="dropdown-menu"><a class="dropdown-overview" href="services.html"><span>All Services</span><em>↗</em></a><a href="services.html#design"><small>01</small><span>Product Design &amp; Development</span></a><a href="services.html#molds"><small>02</small><span>Plastic Injection Mold Making</span></a><a href="services.html#molding"><small>03</small><span>Plastic Injection Molding</span></a><a href="services.html#rapid"><small>04</small><span>Rapid / Soft / Pilot Tooling</span></a><a href="services.html#components"><small>05</small><span>Precision Components &amp; Assemblies</span></a></div></details>`;
    const dropdown = nav.querySelector('.nav-dropdown');
    if (dropdown) {
      document.addEventListener('click', e => { if (!dropdown.contains(e.target)) dropdown.removeAttribute('open'); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') dropdown.removeAttribute('open'); });
      dropdown.querySelectorAll('a').forEach(a => a.addEventListener('click', () => dropdown.removeAttribute('open')));
    }
  }

  document.querySelectorAll('a[href="tel:+919820079110"]').forEach(phone => {
    if (!phone.parentElement.querySelector('a[href="tel:+918779535340"]')) phone.insertAdjacentHTML('afterend', '<a href="tel:+918779535340">+91 87795 35340</a>');  });


  const equipment = document.querySelector('.support-equipment');
  if (equipment && !equipment.textContent.includes('Injection molding')) equipment.insertAdjacentHTML('beforeend', '<span>140T × 2 and 180T injection molding machines</span>');
  const addMedia = (selector, image, alt, caption) => {
    const section = document.querySelector(selector);
    if (section && !section.querySelector('.service-media')) section.insertAdjacentHTML('beforeend', `<figure class="service-media"><img src="${image}" alt="${alt}"><figcaption>${caption}</figcaption></figure>`);
    return section;
  };
  const molds = addMedia('#molds', 'assets/images/content/injection-mold-pro.jpg', 'Precision injection mold', 'Precision injection mold making');
  addMedia('#rapid', 'assets/images/content/rapid-tooling-pro.jpg', 'Rapid pilot tooling and molded samples', 'Tooling with part production');
  addMedia('#components', 'assets/images/showcase/components/heatsink.jpg', 'Precision machined component', 'Precision components and assemblies');
  const componentImage = document.querySelector('#components .service-media:not([data-carousel]) img');
  if (componentImage) componentImage.src = 'assets/images/showcase/components/heatsink.jpg';

  window.initServiceCarousels = function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('[data-carousel]').forEach((carousel, carouselIdx) => {
      if (carousel.dataset.carouselBound) return;
      carousel.dataset.carouselBound = '1';

      const track = carousel.querySelector('[data-carousel-track]');
      const slides = track ? Array.from(track.children) : [];
      const prevBtn = carousel.querySelector('[data-carousel-prev]');
      const nextBtn = carousel.querySelector('[data-carousel-next]');
      const dotsWrap = carousel.querySelector('[data-carousel-dots]');
      const captionEl = carousel.querySelector('[data-carousel-caption]');
      const counterEl = carousel.querySelector('[data-carousel-counter]');
      if (!track || slides.length < 2) return;

      if (dotsWrap) dotsWrap.innerHTML = '';

      let current = 0;
      let timer = null;
      const total = slides.length;
      const pad = n => String(n).padStart(2, '0');

      const dots = slides.map((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Show slide ${idx + 1} of ${total}`);
        dot.addEventListener('click', () => { goTo(idx); resetTimer(); });
        dotsWrap?.appendChild(dot);
        return dot;
      });

      const goTo = idx => {
        current = (idx + total) % total;
        track.style.transform = `translate3d(-${current * 100}%, 0, 0)`;
        if (captionEl) captionEl.textContent = slides[current].dataset.caption || '';
        if (counterEl) counterEl.textContent = `${pad(current + 1)} / ${pad(total)}`;
        dots.forEach((dot, i) => {
          const active = i === current;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-selected', String(active));
        });
      };

      const startTimer = () => {
        if (prefersReducedMotion || timer) return;
        timer = setInterval(() => goTo(current + 1), 4000);
      };
      const stopTimer = () => {
        if (!timer) return;
        clearInterval(timer);
        timer = null;
      };
      const resetTimer = () => { stopTimer(); startTimer(); };

      prevBtn?.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
      nextBtn?.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

      carousel.addEventListener('mouseenter', stopTimer);
      carousel.addEventListener('mouseleave', startTimer);
      carousel.addEventListener('focusin', stopTimer);
      carousel.addEventListener('focusout', e => { if (!carousel.contains(e.relatedTarget)) startTimer(); });

      carousel.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); resetTimer(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); resetTimer(); }
      });

      let touchStartX = null;
      track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
      track.addEventListener('touchend', e => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 40) { goTo(current + (dx < 0 ? 1 : -1)); resetTimer(); }
      }, { passive: true });

      goTo(0);
      setTimeout(startTimer, carouselIdx * 650);
    });
  };
  window.initServiceCarousels();
  if (molds && !document.querySelector('#molding')) molds.insertAdjacentHTML('afterend', '<article id="molding" class="service-detail service-detail--lead"><span class="detail-number">03</span><div><p class="section-kicker">Part production</p><h2>Plastic injection<br><em>molding.</em></h2></div><div><p>Production-ready molded parts for validated designs, from short pilot runs through repeat production. Our molding capability stays closely connected to the tooling team for faster problem solving.</p><ul class="check-list"><li>140T × 2 and 180T injection molding machines</li><li>Controlled production support and part inspection</li><li>Practical handover from mold trial to molded component</li></ul></div><figure class="service-media service-media--design"><div class="media-bar"><span>03 / PART PRODUCTION</span><span>140T × 2 · 180T × 1 PRESSES</span></div><img src="assets/images/content/injection-molding-pro.jpg" alt="Injection molded engineering polymer components"><figcaption>Production-ready injection-molded components across engineering resins</figcaption></figure></article>');

  const machinePhoto = document.querySelector('.machine-image img');
  if (machinePhoto && !machinePhoto.src.includes('cdn.sanity.io')) { machinePhoto.src = 'assets/images/content/cnc-machine.jpg'; machinePhoto.alt = 'Hurco CNC machining centre in the Pro CADCAM Services facility'; }
  const machineFeature = document.querySelector('.machine-feature');
  if (machineFeature && !document.querySelector('.equipment-gallery')) machineFeature.insertAdjacentHTML('afterend', '<section class="equipment-gallery"><div class="container"><figure><img src="assets/images/content/cnc-machine.jpeg" alt="CNC machining centre"><figcaption>CNC machining capability</figcaption></figure><figure><img src="assets/images/content/molded-part.jpeg" alt="Injection molded component"><figcaption>Injection molding capacity — 140T × 2 and 180T × 1</figcaption></figure></div></section>');

  const categories = [['white-goods', 'White Goods', 'showcase/white-goods/toweldispenser.jpg', 'Consumer appliances and daily-use product housings.'], ['electrical', 'Electrical', 'showcase/electrical/eolr.jpg', 'Durable electrical enclosures and component systems.'], ['automotive', 'Automotive', 'image37.jpeg', 'Automotive tooling, trim and production components.'], ['general-engineering', 'General Engineering', 'showcase/general-engineering/blower.jpg', 'Purpose-built parts for industrial applications.'], ['toys', 'Toys', 'showcase/toys/doctor-set-kit.jpg', 'Detailed consumer-product and toy tooling.'], ['furniture', 'Furniture', 'image40.jpeg', 'Furniture fittings, forms and molded details.'], ['medical', 'Medical', 'image9.jpeg', 'Sanitary and medical-adjacent product assemblies.']];
  const gallery = document.querySelector('.portfolio-gallery');
  if (gallery && !document.querySelector('[data-portfolio-categories]')) gallery.insertAdjacentHTML('beforebegin', '<section class="portfolio-category-section"><div class="container"><p class="section-kicker">Browse by sector</p><div class="portfolio-categories" data-portfolio-categories></div></div></section>');
  const portfolio = document.querySelector('[data-portfolio-categories]');
  const imageSource = image => image.startsWith('showcase/') ? `assets/images/${image}` : `assets/images/portfolio/${image}`;
  if (portfolio) portfolio.innerHTML = categories.map(([id, title, image, description]) => `<a class="portfolio-category" href="portfolio-category.html?category=${id}"><img src="${imageSource(image)}" alt="${title} project"><span><small>Portfolio</small><strong>${title}</strong><em>${description}</em></span></a>`).join('');

  const categoryView = document.querySelector('[data-category-view]');
  if (categoryView) {
    const projects = {'white-goods': ['White Goods', ['showcase/white-goods/back-body.jpg', 'showcase/white-goods/diamond-bell.jpg', 'showcase/white-goods/flap.jpg', 'showcase/white-goods/front-body-cabinet.jpg', 'showcase/white-goods/loader-base.jpg', 'showcase/white-goods/musical-bell.jpg', 'showcase/white-goods/toweldispenser.jpg']], electrical: ['Electrical', ['showcase/electrical/eolr.jpg', 'showcase/electrical/lk-compression.jpg', 'showcase/electrical/round-pluggy.jpg']], automotive: ['Automotive', ['image28.jpeg', 'image37.jpeg', 'image39.jpeg']], 'general-engineering': ['General Engineering', ['showcase/general-engineering/blower.jpg', 'showcase/general-engineering/door-handle.jpg', 'showcase/general-engineering/enclosure-bottom.jpg', 'showcase/general-engineering/fan.jpg', 'showcase/general-engineering/sample-tray-base.jpg', 'showcase/general-engineering/top-bottom-casing.jpg', 'showcase/general-engineering/top-cover-and-bottom-cover.jpg']], toys: ['Toys', ['showcase/toys/bevel-both.jpg', 'showcase/toys/doctor-set-case.jpg', 'showcase/toys/doctor-set-kit.jpg', 'showcase/toys/plane-enggineered.jpg', 'showcase/toys/red-stethoscope.jpg', 'showcase/toys/sbt.jpg', 'showcase/toys/spectacle.jpg', 'showcase/toys/van.jpg']], furniture: ['Furniture', ['image40.jpeg', 'image41.jpeg', 'image43.jpeg']], medical: ['Medical', ['image6.jpeg', 'image9.jpeg']]};
    const [title, images] = projects[new URLSearchParams(location.search).get('category')] || projects['white-goods'];
    document.title = `${title} Portfolio | Pro CADCAM Services`;
    categoryView.innerHTML = `<p class="eyebrow">Portfolio</p><h1>${title}</h1><p class="lede">Selected examples of tooling and product work from this sector.</p><div class="category-project-grid">${images.map((image, index) => `<figure><img src="${imageSource(image)}" alt="${title} project ${index + 1}"><figcaption>${title} project</figcaption></figure>`).join('')}</div>`;
  }

  const toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(open)); });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }));
  }

  const form = document.querySelector('[data-mailto-form]');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Pro CADCAM Services enquiry — ${data.get('service')}`;
    const body = [`Name: ${data.get('name')}`, `Email: ${data.get('email')}`, `Company: ${data.get('company') || 'Not provided'}`, `Phone: ${data.get('phone') || 'Not provided'}`, `Service: ${data.get('service')}`, '', 'Project details:', data.get('message')].join('\n');
    const status = form.querySelector('.form-status');
    if (status) { status.textContent = 'Opening your email application with the enquiry…'; status.classList.add('is-success'); }
    window.location.href = `mailto:${window.SITE_CONTACT_EMAIL || 'prakash@procadindia.com'}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;  });

});
