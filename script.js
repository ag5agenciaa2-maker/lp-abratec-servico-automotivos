
// Ensure all code runs after DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  setupNavbar();
  setupHeroMarquee();
  setupIntersectionObserver();
  setupCounters();
  setupReviewsCarousel();
  setupFAQ();
  setupLocationTabs();
  setupContactForm();
  setupScrollToTop();
});

/* ==========================================
   NAVBAR (MOBILE MENU & STICKY SHRINK)
   ========================================== */
function setupNavbar() {
  const header = document.getElementById("navbar-header");
  const island = document.getElementById("navbar-island");
  const btnMobileMenu = document.getElementById("btn-mobile-menu");
  const btnCloseMobile = document.getElementById("btn-close-mobile");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
  const mobileMenuDrawer = document.getElementById("mobile-menu-drawer");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const line1 = document.getElementById("ham-line-1");
  const line2 = document.getElementById("ham-line-2");
  const line3 = document.getElementById("ham-line-3");
  const wrapper = document.getElementById("hamburger-icon-wrapper");

  // Sticky Shrink Scroll Effect: navbar becomes a floating glass island once scrolled
  // PageSpeed fix: rAF batching evita forced reflow (scrollY lido e classes escritas no mesmo frame)
  let scrollRafPending = false;
  window.addEventListener("scroll", () => {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      if (header && island) {
        if (window.scrollY > 50) {
          header.classList.add("py-3");
          header.classList.remove("py-5");
          island.classList.add("bg-[#0C0C14]/80", "backdrop-blur-xl", "border-white/10", "shadow-2xl", "shadow-black/40");
        } else {
          header.classList.remove("py-3");
          header.classList.add("py-5");
          island.classList.remove("bg-[#0C0C14]/80", "backdrop-blur-xl", "border-white/10", "shadow-2xl", "shadow-black/40");
        }
      }
      highlightActiveNav();
    });
  }, { passive: true });

  // Icon Morph Animation Toggle (Hambúrguer -> X)
  const setHamburgerMorph = (isOpen) => {
    if (!line1 || !line2 || !line3) return;
    if (isOpen) {
      line1.style.transform = "translateY(7px) rotate(45deg)";
      line2.style.opacity = "0";
      line2.style.transform = "scaleX(0)";
      line3.style.transform = "translateY(-7px) rotate(-45deg)";
      if (wrapper) wrapper.style.transform = "rotate(90deg)";
    } else {
      line1.style.transform = "none";
      line2.style.opacity = "1";
      line2.style.transform = "none";
      line3.style.transform = "none";
      if (wrapper) wrapper.style.transform = "none";
    }
  };

  // Mobile Menu Drawer Toggles with Staggered Cascading Links
  const openMobileMenu = () => {
    if (mobileMenuOverlay && mobileMenuDrawer) {
      setHamburgerMorph(true);
      mobileMenuOverlay.classList.remove("opacity-0", "pointer-events-none");
      mobileMenuOverlay.classList.add("opacity-100", "pointer-events-auto");
      mobileMenuDrawer.classList.remove("translate-x-full");
      mobileMenuDrawer.classList.add("translate-x-0");
      document.body.classList.add("overflow-hidden");

      // Cascading Link Entrance Animation
      mobileNavLinks.forEach((link, idx) => {
        link.style.transitionDelay = `${idx * 50 + 100}ms`;
        link.style.opacity = "1";
        link.style.transform = "translateX(0)";
      });
    }
  };

  const closeMobileMenu = () => {
    if (mobileMenuOverlay && mobileMenuDrawer) {
      setHamburgerMorph(false);
      mobileMenuOverlay.classList.remove("opacity-100", "pointer-events-auto");
      mobileMenuOverlay.classList.add("opacity-0", "pointer-events-none");
      mobileMenuDrawer.classList.remove("translate-x-0");
      mobileMenuDrawer.classList.add("translate-x-full");
      document.body.classList.remove("overflow-hidden");

      mobileNavLinks.forEach((link) => {
        link.style.transitionDelay = "0ms";
      });
    }
  };

  if (btnMobileMenu) btnMobileMenu.addEventListener("click", () => {
    if (mobileMenuDrawer && mobileMenuDrawer.classList.contains("translate-x-0")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  if (btnCloseMobile) btnCloseMobile.addEventListener("click", closeMobileMenu);
  if (mobileMenuOverlay) mobileMenuOverlay.addEventListener("click", closeMobileMenu);

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Highlight Active Section (Scroll Spy)
  function highlightActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.scrollY;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll(`header nav a[href*='${sectionId}']`).forEach((a) => {
          a.classList.add("text-[#08B8E8]", "bg-white/5");
        });
        document.querySelectorAll(`.mobile-nav-link[href*='${sectionId}']`).forEach((a) => {
          a.classList.add("border-[#08B8E8]/40", "bg-white/[0.08]");
        });
      } else {
        document.querySelectorAll(`header nav a[href*='${sectionId}']`).forEach((a) => {
          a.classList.remove("text-[#08B8E8]", "bg-white/5");
        });
        document.querySelectorAll(`.mobile-nav-link[href*='${sectionId}']`).forEach((a) => {
          a.classList.remove("border-[#08B8E8]/40", "bg-white/[0.08]");
        });
      }
    });
  }
}

/* ==========================================
   HERO INTERACTION
   ========================================== */
function setupHeroMarquee() {
  const heroImage = document.getElementById("hero-image");
  if (heroImage) {
    heroImage.addEventListener("error", () => {
      heroImage.src = "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?q=80&w=1200&auto=format&fit=crop";
    });
  }
}

/* ==========================================
   INTERSECTION OBSERVER (SCROLL EFFECTS)
   ========================================== */
function setupIntersectionObserver() {
  const animatedElements = document.querySelectorAll(".scroll-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  animatedElements.forEach((el) => {
    observer.observe(el);
  });
}

/* ==========================================
   COUNTERS ANIMATION
   ========================================== */
function setupCounters() {
  const counters = document.querySelectorAll(".stat-counter-value");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counterEl = entry.target;
          const target = parseFloat(counterEl.getAttribute("data-target") || "0");
          animateValue(counterEl, 0, target, 1500);
          observer.unobserve(counterEl);
        }
      });
    },
    { threshold: 0.2 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const isFloat = end % 1 !== 0;

  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easedProgress = progress * (2 - progress); // easeOutQuad
    const currentValue = start + easedProgress * (end - start);

    obj.innerHTML = isFloat ? currentValue.toFixed(1) : Math.floor(currentValue).toString();

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      obj.innerHTML = isFloat ? end.toFixed(1) : end.toString();
    }
  };

  window.requestAnimationFrame(step);
}

/* ==========================================
   REVIEWS / DEPOIMENTOS CAROUSEL
   ========================================== */
function setupReviewsCarousel() {
  const reviews = document.querySelectorAll(".review-carousel-item");
  const dots = document.querySelectorAll(".review-dot");
  const btnPrev = document.getElementById("btn-review-prev");
  const btnNext = document.getElementById("btn-review-next");
  const carouselContainer = document.getElementById("reviews-carousel-container");

  if (!reviews.length) return;

  let currentIndex = 0;
  let intervalId = null;
  let isPaused = false;

  // Detecta quais textos realmente estouram 4 linhas e mostra "Ler depoimento completo" só nesses
  reviews.forEach((review) => {
    const text = review.querySelector(".review-text");
    const readMoreBtn = review.querySelector(".review-readmore");
    if (!text || !readMoreBtn) return;

    if (text.scrollHeight > text.clientHeight + 2) {
      readMoreBtn.classList.remove("hidden");
    } else {
      readMoreBtn.classList.add("hidden");
    }

    readMoreBtn.addEventListener("click", () => {
      const expanded = text.classList.toggle("line-clamp-none");
      readMoreBtn.textContent = expanded ? "Ver menos" : "Ler depoimento completo";
    });
  });

  const showReview = (index) => {
    reviews.forEach((review, idx) => {
      if (idx === index) {
        review.classList.remove("opacity-0", "pointer-events-none");
        review.classList.add("opacity-100", "pointer-events-auto");
      } else {
        review.classList.remove("opacity-100", "pointer-events-auto");
        review.classList.add("opacity-0", "pointer-events-none");
        // Recolhe o texto expandido ao trocar de depoimento
        const text = review.querySelector(".review-text");
        const readMoreBtn = review.querySelector(".review-readmore");
        if (text && text.classList.contains("line-clamp-none")) {
          text.classList.remove("line-clamp-none");
          text.classList.add("line-clamp-4");
          if (readMoreBtn) readMoreBtn.textContent = "Ler depoimento completo";
        }
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add("w-4", "bg-electric");
        dot.classList.remove("w-1.5", "bg-white/20");
      } else {
        dot.classList.remove("w-4", "bg-electric");
        dot.classList.add("w-1.5", "bg-white/20");
      }
    });

    currentIndex = index;
  };

  const nextReview = () => {
    const nextIdx = (currentIndex + 1) % reviews.length;
    showReview(nextIdx);
  };

  const prevReview = () => {
    const prevIdx = (currentIndex - 1 + reviews.length) % reviews.length;
    showReview(prevIdx);
  };

  const startAutoPlay = () => {
    if (intervalId) clearInterval(intervalId);
    intervalId = window.setInterval(() => {
      if (!isPaused) nextReview();
    }, 6000);
  };

  if (btnNext) btnNext.addEventListener("click", nextReview);
  if (btnPrev) btnPrev.addEventListener("click", prevReview);

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => showReview(idx));
  });

  if (carouselContainer) {
    carouselContainer.addEventListener("mouseenter", () => { isPaused = true; });
    carouselContainer.addEventListener("mouseleave", () => { isPaused = false; });
  }

  // Initial render
  showReview(0);
  startAutoPlay();
}

/* ==========================================
   FAQ ACCORDIONS
   ========================================== */
function setupFAQ() {
  const faqItems = document.querySelectorAll(".faq-accordion-item");

  const setBadgeActive = (badge) => {
    if (!badge) return;
    badge.classList.add("bg-gradient-to-br", "from-[#1848C8]/25", "to-[#08B8E8]/25", "border-[#08B8E8]/30");
    badge.classList.remove("bg-white/5", "border-white/10");
    const badgeIcon = badge.querySelector("svg");
    if (badgeIcon) {
      badgeIcon.classList.add("text-[#08B8E8]");
      badgeIcon.classList.remove("text-[#C8CDD4]/60");
    }
  };

  const setBadgeInactive = (badge) => {
    if (!badge) return;
    badge.classList.remove("bg-gradient-to-br", "from-[#1848C8]/25", "to-[#08B8E8]/25", "border-[#08B8E8]/30");
    badge.classList.add("bg-white/5", "border-white/10");
    const badgeIcon = badge.querySelector("svg");
    if (badgeIcon) {
      badgeIcon.classList.remove("text-[#08B8E8]");
      badgeIcon.classList.add("text-[#C8CDD4]/60");
    }
  };

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const content = item.querySelector(".faq-content");
    const icon = item.querySelector(".faq-icon");
    const badge = item.querySelector(".faq-badge");

    if (trigger && content) {
      trigger.addEventListener("click", () => {
        const isOpen = !content.classList.contains("max-h-0");

        // Close all other FAQs
        faqItems.forEach((otherItem) => {
          const otherContent = otherItem.querySelector(".faq-content");
          const otherIcon = otherItem.querySelector(".faq-icon");
          const otherBadge = otherItem.querySelector(".faq-badge");
          if (otherContent && otherContent !== content) {
            otherContent.classList.add("max-h-0", "opacity-0", "pointer-events-none");
            otherContent.classList.remove("max-h-96", "opacity-100", "border-t", "border-white/5");
            otherItem.classList.remove("border-electric/30", "bg-royal/5", "shadow-[0_4px_25px_rgba(8,184,232,0.08)]");
            otherItem.classList.add("border-white/5");
            if (otherIcon) otherIcon.classList.remove("rotate-180", "text-electric");
            setBadgeInactive(otherBadge);
          }
        });

        if (isOpen) {
          // Close current
          content.classList.add("max-h-0", "opacity-0", "pointer-events-none");
          content.classList.remove("max-h-96", "opacity-100", "border-t", "border-white/5");
          item.classList.remove("border-electric/30", "bg-royal/5", "shadow-[0_4px_25px_rgba(8,184,232,0.08)]");
          item.classList.add("border-white/5");
          if (icon) icon.classList.remove("rotate-180", "text-electric");
          setBadgeInactive(badge);
        } else {
          // Open current
          content.classList.remove("max-h-0", "opacity-0", "pointer-events-none");
          content.classList.add("max-h-96", "opacity-100", "border-t", "border-white/5");
          item.classList.add("border-electric/30", "bg-royal/5", "shadow-[0_4px_25px_rgba(8,184,232,0.08)]");
          item.classList.remove("border-white/5");
          if (icon) icon.classList.add("rotate-180", "text-electric");
          setBadgeActive(badge);
        }
      });
    }
  });
}

/* ==========================================
   LOCATION MAP (single embed, no tabs)
   ========================================== */
function setupLocationTabs() {
  // Mantido apenas o mapa Google — iframe estático no HTML, sem alternância de abas.
}

/* ==========================================
   CONTACT FORM & Brazilian phone MASK
   ========================================== */
function setupContactForm() {
  const form = document.getElementById("abratec-lead-form");
  const formWrapper = document.getElementById("contact-form-wrapper");
  const phoneInput = document.getElementById("phone-input");

  const errName = document.getElementById("err-name");
  const errPhone = document.getElementById("err-phone");
  const errVehicle = document.getElementById("err-vehicle");

  if (!form) return;

  // Mask function for Brazilian mobile/phone: (XX) XXXXX-XXXX
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      const target = e.target;
      let value = target.value.replace(/\D/g, "");
      if (value.length > 11) value = value.slice(0, 11);

      if (value.length > 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }

      target.value = value;
      if (errPhone) errPhone.innerHTML = "";
    });
  }

  const selectServiceElement = document.getElementById("select-service");

  // External hook from services block to scroll and fill selection
  const serviceCTAs = document.querySelectorAll("[data-action='request-service']");
  serviceCTAs.forEach((cta) => {
    cta.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const serviceName = btn.getAttribute("data-service") || "";
      const contactSection = document.getElementById("contato");

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }

      if (selectServiceElement && serviceName) {
        selectServiceElement.value = serviceName;
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("name-input");
    const vehicleInput = document.getElementById("vehicle-input");
    const messageInput = document.getElementById("message-input");

    let hasErrors = false;

    // Reset errors
    if (errName) errName.innerHTML = "";
    if (errPhone) errPhone.innerHTML = "";
    if (errVehicle) errVehicle.innerHTML = "";

    if (!nameInput.value.trim()) {
      if (errName) errName.innerHTML = "O nome completo é obrigatório.";
      hasErrors = true;
    }

    const phoneDigits = phoneInput.value.replace(/\D/g, "");
    if (!phoneInput.value.trim()) {
      if (errPhone) errPhone.innerHTML = "O telefone/WhatsApp é obrigatório.";
      hasErrors = true;
    } else if (phoneDigits.length < 10) {
      if (errPhone) errPhone.innerHTML = "Por favor, insira um telefone válido com DDD.";
      hasErrors = true;
    }

    if (!vehicleInput.value.trim()) {
      if (errVehicle) errVehicle.innerHTML = "Por favor, informe a marca e o modelo do veículo.";
      hasErrors = true;
    }

    if (hasErrors) return;

    // Simulate backend loading spinner on submit
    const submitBtn = form.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>`;

    setTimeout(() => {
      // Success State Rendering
      if (formWrapper) {
        const leadName = nameInput.value;
        const leadPhone = phoneInput.value;
        const leadVehicle = vehicleInput.value;
        const leadService = selectServiceElement.value;
        const leadMessage = messageInput.value;

        // WhatsApp message generator (Padrão AG5)
        let textMessage = `Olá, me chamo ${leadName}, vim através do site e gostaria de uma informação.\n`;
        textMessage += `\n- Telefone: ${leadPhone}`;
        textMessage += `\n- Veículo: ${leadVehicle}`;
        textMessage += `\n- Serviço: ${leadService}`;
        if (leadMessage) textMessage += `\n- Mensagem: ${leadMessage}`;

        const encodedMsg = encodeURIComponent(textMessage);
        const waUrl = `https://wa.me/5521989203073?text=${encodedMsg}`;

        formWrapper.innerHTML = `
          <div class="text-center py-8 space-y-6 animate-fade-in">
            <div class="w-16 h-16 bg-electric/15 border border-electric/30 text-electric rounded-full flex items-center justify-center mx-auto animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>

            <div>
              <h3 class="font-display font-black text-2xl text-white uppercase">SOLICITAÇÃO RECEBIDA!</h3>
              <p class="font-sans text-xs sm:text-sm text-chrome mt-2 leading-relaxed">
                Olá <strong>${leadName}</strong>, seu pedido de diagnóstico para o veículo <strong>${leadVehicle}</strong> foi registrado em nosso painel com sucesso.
              </p>
            </div>

            <div class="p-4 bg-dark-base rounded-xl border border-white/5 text-left text-xs space-y-2 font-mono text-chrome/85">
              <div><span class="text-white font-semibold">Categoria:</span> ${leadService}</div>
              <div><span class="text-white font-semibold">WhatsApp de contato:</span> ${leadPhone}</div>
              ${leadMessage ? `<div><span class="text-white font-semibold">Sintomas:</span> ${leadMessage}</div>` : ""}
            </div>

            <div class="space-y-3">
              <a
                href="${waUrl}"
                target="_blank"
                rel="noreferrer"
                class="w-full flex items-center justify-center gap-2 py-4 bg-green-600 hover:bg-green-700 text-white font-sans text-sm font-bold rounded-xl shadow-lg transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                <span>Adiantar Atendimento no WhatsApp</span>
              </a>

              <button
                onclick="window.location.reload();"
                class="text-xs text-chrome hover:text-white underline transition-colors"
              >
                Enviar outro orçamento
              </button>
            </div>
          </div>
        `;
      }
    }, 1200);
  });
}

/* ==========================================
   SCROLL TO TOP BUTTON
   ========================================== */
function setupScrollToTop() {
  const btnScrollTop = document.getElementById("btn-scroll-top");
  if (btnScrollTop) {
    btnScrollTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ──────────────────────────────────────────────
   WHATSAPP PREMIUM — Balão flutuante (AG5 V4)

   Timeline:
     • t=0s  → usuário chega na 3ª seção (servicos) → botão verde aparece imediatamente
     • t=25s → balão sobe ("digitando..." por 2.5s → mensagem real)
     • t=40s → balão some automaticamente (visível por 15s)
     • t=45s → badge vermelho "1" aparece (5s depois de sumir) — nicho tranquilo

   Se o usuário fechar manualmente: badge aparece 5s depois.
   Se o usuário clicar no botão WhatsApp: tudo é limpo (sem badge), abre wa.me.
─────────────────────────────────────────────── */
(function initWaPremium() {
  // ─── CONFIGURAÇÃO POR PROJETO ───
  const MODO_COMPLIANCE = false; // Oficina mecânica = nicho tranquilo → badge habilitado

  const bubble        = document.getElementById('wa-message-bubble');
  const typing        = document.getElementById('wa-typing');
  const realMessage   = document.getElementById('wa-real-message');
  const badge         = document.getElementById('wa-notification');
  const closeBtn      = document.getElementById('wa-close-btn');
  const mainBtn       = document.getElementById('wa-main-btn');
  const targetSection = document.getElementById('servicos');

  if (!bubble || !typing || !realMessage || !closeBtn || !mainBtn || !targetSection) return;

  const DELAY_BALAO            = 25000; // 25s após entrar na seção
  const DURATION_TYPING        = 2500;  // 2.5s de "digitando..."
  const DURATION_BALAO_VISIVEL = 15000; // 15s exibido depois de aparecer
  const DELAY_BADGE_APOS_SUMIR = 5000;  // 5s após sumir → badge

  let triggered = false;
  let autoHideTimer = null;
  let badgeTimer = null;
  let userClosed = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;

        // Botão flutuante aparece imediatamente
        mainBtn.classList.add('visible');

        // t=25s → balão sobe
        setTimeout(() => {
          if (userClosed) return;
          bubble.classList.add('show');

          // 2.5s de "digitando..." → mensagem real (via classes utilitárias, sem inline style)
          setTimeout(() => {
            if (userClosed) return;
            typing.classList.add('is-hidden');
            realMessage.classList.add('is-visible');
            requestAnimationFrame(() => realMessage.classList.add('is-in'));
          }, DURATION_TYPING);

          // t=40s → balão some automaticamente
          autoHideTimer = setTimeout(() => {
            if (userClosed) return;
            bubble.classList.remove('show');

            // t=45s → badge "1" aparece (só se NÃO for Compliance)
            if (!MODO_COMPLIANCE && badge) {
              badgeTimer = setTimeout(() => {
                if (userClosed) return;
                badge.classList.add('show');
              }, DELAY_BADGE_APOS_SUMIR);
            }
          }, DURATION_BALAO_VISIVEL);
        }, DELAY_BALAO);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(targetSection);

  closeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    userClosed = true;
    bubble.classList.remove('show');
    if (autoHideTimer) clearTimeout(autoHideTimer);
    if (badgeTimer) clearTimeout(badgeTimer);
    // Badge pós-close: só em nicho tranquilo
    if (!MODO_COMPLIANCE && badge) {
      setTimeout(() => { badge.classList.add('show'); }, DELAY_BADGE_APOS_SUMIR);
    }
  });

  mainBtn.addEventListener('click', () => {
    bubble.classList.remove('show');
    if (badge) badge.classList.remove('show');
    if (autoHideTimer) clearTimeout(autoHideTimer);
    if (badgeTimer) clearTimeout(badgeTimer);
  });
})();
