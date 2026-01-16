/* =====================================================
   NAV TOGGLE
===================================================== */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navLinks.classList.toggle("active");
});


/* =====================================================
   GSAP CONFIG
===================================================== */
gsap.registerPlugin(ScrollTrigger);

gsap.defaults({
  ease: "power4.out",
  duration: 1.2
});

// smoother scroll syncing
ScrollTrigger.config({
  ignoreMobileResize: true
});


/* =====================================================
   HERO SECTION
===================================================== */
const heroTL = gsap.timeline({
  scrollTrigger: {
    trigger: ".about-hero",
    start: "top 75%",
    end: "bottom top",
    toggleActions: "play reverse play reverse"
  }
});

heroTL
  .from(".left-content", {
    x: -140,
    opacity: 0
  })
  .from(".right-image", {
    x: 140,
    opacity: 0
  }, "-=0.8");


/* =====================================================
   VALUES SECTION (CINEMATIC DEPTH)
===================================================== */
document.querySelectorAll(".value-card").forEach((card, i) => {

  gsap.from(card, {
    y: 120,
    opacity: 0,
    scale: 0.94,
    duration: 1,
    delay: i * 0.1,
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
      end: "bottom top",
      toggleActions: "play reverse play reverse"
    }
  });

});


/* =====================================================
   PRODUCTS / ZIGZAG SECTION
===================================================== */
document.querySelectorAll(".zigzag-row").forEach((row) => {

  const fromX = row.classList.contains("reverse") ? 160 : -160;

  gsap.from(row, {
    x: fromX,
    opacity: 0,
    duration: 1.3,
    scrollTrigger: {
      trigger: row,
      start: "top 75%",
      end: "bottom top",
      toggleActions: "play reverse play reverse"
    }
  });

});


/* =====================================================
   SECTION TITLES (SUBTLE LIFT)
===================================================== */
gsap.utils.toArray(".section-title").forEach(title => {

  gsap.from(title, {
    y: 60,
    opacity: 0,
    scrollTrigger: {
      trigger: title,
      start: "top 85%",
      toggleActions: "play reverse play reverse"
    }
  });

});


/* =====================================================
   FOOTER CINEMATIC FADE
===================================================== */
const footerTL = gsap.timeline({
  scrollTrigger: {
    trigger: ".cinematic-footer",
    start: "top 85%",
    toggleActions: "play none none reverse"
  }
});

footerTL
  .from(".footer-col", {
    y: 80,
    opacity: 0,
    stagger: 0.15
  })
  .from(".footer-bottom", {
    opacity: 0
  }, "-=0.5");


/* =====================================================
   OPTIONAL PARALLAX (SUBTLE)
===================================================== */
gsap.utils.toArray(".zigzag-image img").forEach(img => {
  gsap.to(img, {
    y: -40,
    scrollTrigger: {
      trigger: img,
      scrub: true
    }
  });
});