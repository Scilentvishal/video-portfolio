/**
 * ==========================================================================
 * AURA CINEMA - MAIN JAVASCRIPT CONTROLLER
 * Pure Vanilla JavaScript: Dynamic Rendering, Filter Engine, Video Controls,
 * Custom Cursor, Carousel Slider, FAQ Accordion, WhatsApp Form Generator.
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure config & data are loaded
  const config = window.siteConfig || {};
  const data = window.portfolioData || {};

  // Clean any legacy theme overrides to maintain pure dark cinema identity
  document.documentElement.classList.remove("light");
  try { localStorage.removeItem("aura_theme"); } catch(e) {}

  // Initialize all modular components
  initGlobalData(config);
  initHeaderAndNav();
  initHeroControls(config);
  initStatsCounter(config);
  initPortfolioEngine(data.projects, data.categories);
  initServices(data.services);
  initVisualPrinciples(data.principles);
  initShowcasePlayer();
  initProcessTimeline(data.process);
  initEquipment(data.equipment);
  initTestimonials(data.testimonials);
  initClientLogos(config.clients);
  initSocialGallery(data.socialPosts);
  initFaqAccordion(data.faqs);
  initContactForm(config);
  initFloatingWhatsApp(config);
  initCustomCursor();
  initScrollAnimations();
});

/**
 * 1. Global Data Injection (Branding, Links, Meta)
 */
function initGlobalData(config) {
  // Brand Names & Titles
  document.querySelectorAll("[data-bind='businessName']").forEach(el => el.textContent = config.businessName);
  document.querySelectorAll("[data-bind='name']").forEach(el => el.textContent = config.name);
  document.querySelectorAll("[data-bind='title']").forEach(el => el.textContent = config.title);
  document.querySelectorAll("[data-bind='location']").forEach(el => el.textContent = config.location);
  document.querySelectorAll("[data-bind='availability']").forEach(el => el.textContent = config.availability);
  document.querySelectorAll("[data-bind='phone']").forEach(el => {
    el.textContent = config.phone;
    if (el.tagName === 'A') el.href = `tel:${config.phone.replace(/\s+/g, '')}`;
  });
  document.querySelectorAll("[data-bind='email']").forEach(el => {
    el.textContent = config.email;
    if (el.tagName === 'A') el.href = `mailto:${config.email}`;
  });

  // Social Links
  document.querySelectorAll("[data-bind-link='instagram']").forEach(el => el.href = config.instagram);
  document.querySelectorAll("[data-bind-link='youtube']").forEach(el => el.href = config.youtube);
  document.querySelectorAll("[data-bind-link='facebook']").forEach(el => el.href = config.facebook);

  // WhatsApp direct link for simple CTA buttons
  const defaultWhatsAppUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent("Hi " + config.businessName + ", I came across your portfolio and would like to enquire about a videography project.")}`;
  document.querySelectorAll("[data-bind-link='whatsapp']").forEach(el => {
    el.href = defaultWhatsAppUrl;
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // Year in Footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/**
 * 2. Header & Navigation Controller
 */
function initHeaderAndNav() {
  const header = document.getElementById("main-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  // Scroll effect for navbar (Transparent -> Glass Dark)
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("glass-nav", "py-3");
      header.classList.remove("py-5", "bg-transparent");
    } else {
      header.classList.remove("glass-nav", "py-3");
      header.classList.add("py-5", "bg-transparent");
    }
  }, { passive: true });

  // Mobile Menu Toggle
  const openMobileMenu = () => {
    mobileMenu.classList.remove("hidden");
    setTimeout(() => {
      mobileMenu.classList.remove("opacity-0", "pointer-events-none");
      document.body.style.overflow = "hidden";
    }, 10);
  };

  const closeMobileMenu = () => {
    mobileMenu.classList.add("opacity-0", "pointer-events-none");
    document.body.style.overflow = "";
    setTimeout(() => {
      mobileMenu.classList.add("hidden");
    }, 300);
  };

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileMenu);
  if (mobileMenuClose) mobileMenuClose.addEventListener("click", closeMobileMenu);
  mobileNavLinks.forEach(link => link.addEventListener("click", closeMobileMenu));
}

/**
 * 3. Hero Video Controls & Showreel Modal
 */
function initHeroControls(config) {
  const heroVideo = document.getElementById("hero-video");
  const soundToggleBtn = document.getElementById("hero-sound-toggle");
  const soundText = document.getElementById("hero-sound-text");
  const soundIcon = document.getElementById("hero-sound-icon");
  
  const playReelBtn = document.getElementById("play-reel-btn");
  const showreelModal = document.getElementById("showreel-modal");
  const showreelVideo = document.getElementById("showreel-video");
  const closeReelModal = document.getElementById("close-reel-modal");

  // Sound Toggle for Hero Background
  if (soundToggleBtn && heroVideo) {
    soundToggleBtn.addEventListener("click", () => {
      heroVideo.muted = !heroVideo.muted;
      if (heroVideo.muted) {
        soundText.textContent = "SOUND OFF";
        soundIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />`;
      } else {
        soundText.textContent = "SOUND ON";
        soundIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />`;
      }
    });
  }

  // Fullscreen Showreel Modal
  const openShowreel = (videoUrl, title = "AURA CINEMA — Official Showreel") => {
    if (!showreelModal || !showreelVideo) return;
    const url = videoUrl || (config.hero && config.hero.showreelUrl) || heroVideo?.src;
    showreelVideo.src = url;
    document.getElementById("modal-project-title").textContent = title;
    showreelModal.classList.add("active");
    document.body.style.overflow = "hidden";
    showreelVideo.play().catch(() => {});
  };

  const closeShowreel = () => {
    if (!showreelModal || !showreelVideo) return;
    showreelVideo.pause();
    showreelVideo.src = "";
    showreelModal.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (playReelBtn) {
    playReelBtn.addEventListener("click", () => openShowreel());
  }

  if (closeReelModal) {
    closeReelModal.addEventListener("click", closeShowreel);
  }

  if (showreelModal) {
    showreelModal.addEventListener("click", (e) => {
      if (e.target === showreelModal || e.target.classList.contains("modal-backdrop")) {
        closeShowreel();
      }
    });
  }

  // Keyboard navigation for modal (ESC key)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && showreelModal && showreelModal.classList.contains("active")) {
      closeShowreel();
    }
  });

  // Expose opener globally for project cards
  window.openProjectModal = openShowreel;
}

/**
 * 4. Stats Counter Animation on Viewport Entry
 */
function initStatsCounter(config) {
  const container = document.getElementById("stats-container");
  if (!container || !config.stats) return;

  container.innerHTML = config.stats.map((stat, idx) => `
    <div class="flex flex-col items-center text-center px-4 py-6 ${idx !== config.stats.length - 1 ? 'lg:border-r border-subtle' : ''}">
      <div class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-2 flex items-baseline">
        <span class="stat-number" data-target="${stat.value}">0</span>
        <span class="text-accent ml-1">${stat.suffix}</span>
      </div>
      <div class="text-sm font-semibold tracking-wide text-zinc-300 uppercase mb-1">${stat.label}</div>
      <div class="text-xs text-zinc-500 font-light">${stat.description}</div>
    </div>
  `).join("");

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counters = container.querySelectorAll(".stat-number");
        counters.forEach(counter => {
          const target = +counter.getAttribute("data-target");
          const duration = 2000;
          const step = Math.ceil(target / (duration / 25));
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              counter.textContent = target;
              clearInterval(timer);
            } else {
              counter.textContent = current;
            }
          }, 25);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(container);
}

/**
 * 5. Portfolio Engine & Filter Logic
 */
function initPortfolioEngine(projects = [], categories = []) {
  const filterContainer = document.getElementById("portfolio-filters");
  const gridContainer = document.getElementById("portfolio-grid");
  if (!filterContainer || !gridContainer) return;

  // Render Filter Buttons
  filterContainer.innerHTML = categories.map(cat => `
    <button class="filter-btn ${cat.id === 'all' ? 'active' : ''}" data-filter="${cat.id}">
      ${cat.label}
    </button>
  `).join("");

  // Function to render projects
  const renderProjects = (filterId = "all") => {
    const filtered = filterId === "all" 
      ? projects 
      : projects.filter(p => p.category.toLowerCase() === filterId.toLowerCase());

    if (filtered.length === 0) {
      gridContainer.innerHTML = `
        <div class="col-span-12 text-center py-20 text-zinc-500 font-display">
          No films found in this category yet.
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = filtered.map((proj, idx) => {
      let layoutClass = "card-aspect-standard";
      if (proj.aspect === "landscape-large") layoutClass = "card-aspect-large";
      else if (proj.aspect === "portrait-tall") layoutClass = "card-aspect-tall";
      else if (proj.aspect === "landscape-wide") layoutClass = "card-aspect-wide";

      return `
        <div class="project-card ${layoutClass} group cursor-pointer" 
             data-category="${proj.category}" 
             data-video="${proj.video}"
             data-title="${proj.title}"
             data-subtitle="${proj.subtitle}">
          
          <!-- Base Poster Image -->
          <img src="${proj.image}" alt="${proj.title}" class="project-media" loading="lazy" />
          
          <!-- Video Preview on Hover / Touch -->
          <video class="project-video-preview" loop muted playsinline preload="none" poster="${proj.image}">
            <source src="${proj.video}" type="video/mp4" />
          </video>

          <!-- Dark Gradient Vignette Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500"></div>

          <!-- Top Metadata Badge -->
          <div class="absolute top-3 left-3 right-3 sm:top-6 sm:left-6 sm:right-6 flex justify-between items-center z-10">
            <span class="px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md rounded-full border border-white/10">
              ${proj.categoryLabel}
            </span>
            <span class="text-[11px] sm:text-xs text-zinc-400 font-mono flex items-center gap-1.5 bg-black/40 px-2 sm:px-2.5 py-1 rounded-full backdrop-blur-sm">
              <span class="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
              ${proj.duration}
            </span>
          </div>

          <!-- Bottom Project Information & CTA -->
          <div class="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 z-10 flex flex-col justify-end">
            <div class="text-[11px] sm:text-xs font-medium text-accent tracking-widest uppercase mb-1">
              ${proj.location} · ${proj.year}
            </div>
            <h3 class="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white mb-2 group-hover:text-accent transition-colors break-words">
              ${proj.title}
            </h3>
            <p class="text-xs sm:text-sm text-zinc-300 font-light line-clamp-2 max-w-xl mb-3 sm:mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
              ${proj.description}
            </p>
            
            <div class="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-accent uppercase transform translate-y-1 sm:translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
              <span>Watch Film</span>
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </div>
          </div>
        </div>
      `;
    }).join("");

    // Attach Video Hover & Modal Trigger Handlers to Rendered Cards
    const cards = gridContainer.querySelectorAll(".project-card");
    cards.forEach(card => {
      const video = card.querySelector(".project-video-preview");

      // Hover Play
      card.addEventListener("mouseenter", () => {
        if (video && video.paused) {
          video.play().catch(() => {});
        }
      });

      card.addEventListener("mouseleave", () => {
        if (video && !video.paused) {
          video.pause();
          video.currentTime = 0;
        }
      });

      // Card Click -> Open Fullscreen Modal
      card.addEventListener("click", () => {
        const videoUrl = card.getAttribute("data-video");
        const title = card.getAttribute("data-title") + " — " + card.getAttribute("data-subtitle");
        if (window.openProjectModal) {
          window.openProjectModal(videoUrl, title);
        }
      });
    });
  };

  // Initial Render
  renderProjects("all");

  // Filter Button Events
  filterContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    filterContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    renderProjects(filter);
  });
}

/**
 * 6. Editorial Services Section
 */
function initServices(services = []) {
  const container = document.getElementById("services-container");
  if (!container || !services) return;

  container.innerHTML = services.map(srv => `
    <div class="service-row py-8 md:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 group cursor-pointer"
         onclick="scrollToContact('${srv.title}')">
      
      <!-- Number & Title -->
      <div class="flex items-start md:items-center gap-6 md:gap-10">
        <span class="service-number font-mono text-xl md:text-2xl text-zinc-500 font-light transition-all duration-300">
          ${srv.number}
        </span>
        <div>
          <span class="text-xs uppercase tracking-widest text-accent font-semibold block mb-1">
            ${srv.tagline}
          </span>
          <h3 class="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-white group-hover:text-accent transition-colors">
            ${srv.title}
          </h3>
        </div>
      </div>

      <!-- Description & Deliverables -->
      <div class="lg:max-w-md xl:max-w-lg">
        <p class="text-sm md:text-base text-zinc-400 font-light mb-3 leading-relaxed">
          ${srv.description}
        </p>
        <div class="flex flex-wrap gap-2">
          ${srv.deliverables.map(d => `
            <span class="text-xs text-zinc-500 bg-white/5 px-2.5 py-1 rounded border border-white/5">
              ${d}
            </span>
          `).join("")}
        </div>
      </div>

      <!-- Arrow Action & Floating Preview Hover -->
      <div class="hidden lg:flex items-center gap-4">
        <div class="service-floating-preview">
          <img src="${srv.image}" alt="${srv.title}" class="w-full h-full object-cover" />
        </div>
        <div class="service-arrow w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:border-accent transition-all">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </div>
      </div>
    </div>
  `).join("");
}

// Global helper to scroll to contact and auto-select service
window.scrollToContact = (serviceName) => {
  const contactSection = document.getElementById("contact");
  const projectTypeSelect = document.getElementById("contact-project-type");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
    if (projectTypeSelect && serviceName) {
      // Find matching option
      for (let option of projectTypeSelect.options) {
        if (serviceName.toUpperCase().includes(option.value.toUpperCase())) {
          projectTypeSelect.value = option.value;
          break;
        }
      }
    }
  }
};

/**
 * 7. Visual Principles ("Every Story Has Its Own Language")
 */
function initVisualPrinciples(principles = []) {
  const container = document.getElementById("principles-container");
  if (!container || !principles) return;

  container.innerHTML = principles.map(p => `
    <div class="p-8 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-accent/30 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div class="font-mono text-accent text-sm font-bold tracking-widest mb-4">${p.number}</div>
        <h3 class="text-2xl font-display font-bold text-white mb-3">${p.title}</h3>
        <p class="text-sm text-zinc-400 font-light leading-relaxed mb-6">${p.description}</p>
      </div>
      <div class="border-t border-white/5 pt-4 text-xs italic text-zinc-500 font-serif">
        "${p.quote}"
      </div>
    </div>
  `).join("");
}

/**
 * 8. Cinematography Showcase Video Player ("Through Our Lens")
 */
function initShowcasePlayer() {
  const video = document.getElementById("showcase-video");
  const playBtn = document.getElementById("showcase-play-btn");
  const soundBtn = document.getElementById("showcase-sound-btn");
  const fullscreenBtn = document.getElementById("showcase-fs-btn");
  if (!video) return;

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (video.paused) {
        video.play();
        playBtn.innerHTML = `<svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>`;
      } else {
        video.pause();
        playBtn.innerHTML = `<svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
      }
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      soundBtn.classList.toggle("text-accent", !video.muted);
    });
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", () => {
      if (video.requestFullscreen) video.requestFullscreen();
      else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
    });
  }
}

/**
 * 9. Process Timeline
 */
function initProcessTimeline(process = []) {
  const container = document.getElementById("process-container");
  if (!container || !process) return;

  container.innerHTML = process.map((step, idx) => `
    <div class="relative w-full p-6 md:p-8 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-accent/30 transition-all flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-4">
          <span class="font-mono text-accent text-2xl font-bold">${step.step}</span>
          <span class="w-2 h-2 rounded-full bg-accent/40"></span>
        </div>
        <h3 class="text-xl font-display font-bold text-white mb-1">${step.title}</h3>
        <div class="text-xs text-accent/80 font-medium tracking-wide uppercase mb-3">${step.subtitle}</div>
        <p class="text-sm text-zinc-400 font-light leading-relaxed">${step.description}</p>
      </div>
    </div>
  `).join("");
}

/**
 * 10. Equipment Showcase
 */
function initEquipment(equipment = []) {
  const container = document.getElementById("equipment-container");
  if (!container || !equipment) return;

  container.innerHTML = equipment.map(cat => `
    <div class="p-6 md:p-8 rounded-2xl bg-zinc-900/20 border border-white/5 hover:border-white/15 transition-all">
      <h3 class="text-sm font-display font-bold tracking-widest text-accent uppercase mb-5 pb-3 border-b border-white/5">
        ${cat.category}
      </h3>
      <ul class="space-y-4">
        ${cat.items.map(item => `
          <li class="flex flex-col">
            <span class="text-sm font-semibold text-zinc-200">${item.name}</span>
            <span class="text-xs text-zinc-500 font-light">${item.spec}</span>
          </li>
        `).join("")}
      </ul>
    </div>
  `).join("");
}

/**
 * 11. Testimonial Slider / Carousel
 */
function initTestimonials(testimonials = []) {
  const container = document.getElementById("testimonial-slides");
  const dotsContainer = document.getElementById("testimonial-dots");
  const prevBtn = document.getElementById("test-prev");
  const nextBtn = document.getElementById("test-next");
  if (!container || !testimonials.length) return;

  let currentIndex = 0;

  // Render Slides
  container.innerHTML = testimonials.map((t, idx) => `
    <div class="testimonial-slide transition-opacity duration-500 ${idx === 0 ? 'block' : 'hidden'}">
      <div class="max-w-3xl mx-auto text-center">
        <div class="flex justify-center mb-6">
          <div class="flex gap-1 text-accent">
            ${Array(t.rating).fill('<svg class="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>').join("")}
          </div>
        </div>
        <blockquote class="text-xl md:text-2xl lg:text-3xl font-editorial italic text-zinc-100 leading-relaxed mb-8">
          "${t.quote}"
        </blockquote>
        <div class="text-base font-display font-bold text-white">${t.name}</div>
        <div class="text-xs text-accent uppercase tracking-widest mt-1">${t.project} · ${t.location}</div>
      </div>
    </div>
  `).join("");

  // Render Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = testimonials.map((_, idx) => `
      <button class="w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === 0 ? 'bg-accent w-8' : 'bg-white/20'}" data-slide="${idx}"></button>
    `).join("");
  }

  const showSlide = (index) => {
    const slides = container.querySelectorAll(".testimonial-slide");
    const dots = dotsContainer ? dotsContainer.querySelectorAll("button") : [];
    
    slides.forEach((s, idx) => {
      s.classList.toggle("hidden", idx !== index);
    });

    dots.forEach((d, idx) => {
      if (idx === index) {
        d.className = "w-8 h-2.5 rounded-full bg-accent transition-all duration-300";
      } else {
        d.className = "w-2.5 h-2.5 rounded-full bg-white/20 transition-all duration-300";
      }
    });

    currentIndex = index;
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const newIdx = (currentIndex - 1 + testimonials.length) % testimonials.length;
      showSlide(newIdx);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const newIdx = (currentIndex + 1) % testimonials.length;
      showSlide(newIdx);
    });
  }

  if (dotsContainer) {
    dotsContainer.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const idx = +e.target.getAttribute("data-slide");
        showSlide(idx);
      }
    });
  }
}

/**
 * 12. Client Logos
 */
function initClientLogos(clients = []) {
  const container = document.getElementById("client-logos-container");
  if (!container || !clients) return;

  container.innerHTML = clients.map(c => `
    <div class="flex flex-col items-center justify-center p-4 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
      <span class="font-display font-bold text-lg md:text-xl tracking-wider text-white">${c.name}</span>
      <span class="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">${c.label}</span>
    </div>
  `).join("");
}

/**
 * 13. Social / Instagram Showcase
 */
function initSocialGallery(posts = []) {
  const container = document.getElementById("social-gallery-container");
  if (!container || !posts) return;

  container.innerHTML = posts.map(post => `
    <a href="${post.link}" target="_blank" rel="noopener noreferrer" 
       class="group relative aspect-square rounded-xl overflow-hidden bg-zinc-900 border border-white/5 block">
      <img src="${post.image}" alt="Instagram feed" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
      <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 z-10">
        <div class="flex justify-end">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </div>
        <div>
          <p class="text-xs text-white line-clamp-2 mb-2 font-light">${post.caption}</p>
          <div class="text-[11px] font-semibold text-accent flex items-center gap-1">
            <span>View on Instagram</span>
            <span>→</span>
          </div>
        </div>
      </div>
    </a>
  `).join("");
}

/**
 * 14. FAQ Accordion
 */
function initFaqAccordion(faqs = []) {
  const container = document.getElementById("faq-container");
  if (!container || !faqs) return;

  container.innerHTML = faqs.map((faq, idx) => `
    <div class="faq-item border-b border-white/10 py-6 transition-all">
      <button class="faq-question w-full flex justify-between items-center text-left gap-4 group">
        <span class="text-lg md:text-xl font-display font-medium text-zinc-200 group-hover:text-accent transition-colors">
          ${faq.question}
        </span>
        <span class="faq-icon w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:border-accent transition-transform duration-300">
          +
        </span>
      </button>
      <div class="faq-content">
        <p class="text-zinc-400 font-light text-sm md:text-base leading-relaxed pt-4 max-w-3xl">
          ${faq.answer}
        </p>
      </div>
    </div>
  `).join("");

  const items = container.querySelectorAll(".faq-item");
  items.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    questionBtn.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      // Close all
      items.forEach(i => i.classList.remove("active"));
      // Toggle current
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

/**
 * 15. Intelligent WhatsApp Contact Form Engine
 */
function initContactForm(config) {
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contact-name")?.value.trim();
    const phone = document.getElementById("contact-phone")?.value.trim();
    const email = document.getElementById("contact-email")?.value.trim();
    const projectType = document.getElementById("contact-project-type")?.value || "Videography";
    const date = document.getElementById("contact-date")?.value || "TBD";
    const location = document.getElementById("contact-location")?.value.trim() || "TBD";
    const budget = document.getElementById("contact-budget")?.value || "Flexible";
    const message = document.getElementById("contact-message")?.value.trim() || "No extra message provided";

    if (!name || !phone) {
      if (formStatus) {
        formStatus.innerHTML = `<span class="text-red-400">Please provide at least your name and phone number.</span>`;
      }
      return;
    }

    // Compose formatted WhatsApp Message
    const formattedText = 
`*NEW PROJECT ENQUIRY — ${config.businessName}*
---------------------------------------
👤 *Client Name:* ${name}
📞 *Phone:* ${phone}
✉️ *Email:* ${email || "Not specified"}
🎬 *Project Type:* ${projectType}
📅 *Event Date:* ${date}
📍 *Location:* ${location}
💰 *Budget Range:* ${budget}
---------------------------------------
📝 *Vision / Message:*
${message}
---------------------------------------
Sent via portfolio website.`;

    const encodedText = encodeURIComponent(formattedText);
    const whatsappUrl = `https://wa.me/${config.whatsapp}?text=${encodedText}`;

    // Display temporary success status before redirect
    if (formStatus) {
      formStatus.innerHTML = `<span class="text-accent flex items-center justify-center gap-2">
        <svg class="animate-spin h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
        Opening WhatsApp with your project details...
      </span>`;
    }

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    setTimeout(() => {
      form.reset();
      if (formStatus) {
        formStatus.innerHTML = `<span class="text-green-400">Message prepared in WhatsApp! We'll reply shortly.</span>`;
      }
    }, 1500);
  });
}

/**
 * 16. Floating WhatsApp Button
 */
function initFloatingWhatsApp(config) {
  const btn = document.getElementById("floating-whatsapp-btn");
  if (!btn) return;

  const defaultMsg = encodeURIComponent(`Hi ${config.businessName}, I would like to enquire about booking a shoot.`);
  btn.href = `https://wa.me/${config.whatsapp}?text=${defaultMsg}`;
}

/**
 * 17. Custom Cursor Engine (Desktop)
 */
function initCustomCursor() {
  const dot = document.querySelector(".custom-cursor-dot");
  const outline = document.querySelector(".custom-cursor-outline");
  if (!dot || !outline) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let outlineX = mouseX;
  let outlineY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  // Smooth animation loop for outline
  const renderCursor = () => {
    outlineX += (mouseX - outlineX) * 0.18;
    outlineY += (mouseY - outlineY) * 0.18;
    outline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  // Hover states
  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("a, button, .filter-btn, input, select, textarea");
    const isProjectCard = e.target.closest(".project-card");

    if (isProjectCard) {
      outline.classList.add("cursor-play");
      outline.textContent = "PLAY";
    } else if (target) {
      outline.classList.add("cursor-hover");
      outline.textContent = "";
    } else {
      outline.classList.remove("cursor-play", "cursor-hover");
      outline.textContent = "";
    }
  });

  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    outline.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    dot.style.opacity = "1";
    outline.style.opacity = "1";
  });
}

/**
 * 18. Scroll Animations (IntersectionObserver)
 */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal-fade, .reveal-stagger");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => observer.observe(el));
}
