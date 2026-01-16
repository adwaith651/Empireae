gsap.registerPlugin(ScrollTrigger);

/* ===============================
   HERO IMAGE SCROLL ANIMATION
================================ */

gsap.fromTo("#cinematicProduct",
    {
        scale: 0.3,
        opacity: 0,
        rotation: -60
    },
    {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1.6,
        ease: "power4.out",
        scrollTrigger: {
            trigger: "#hero",
            start: "top center",
            toggleActions: "play reverse play reverse"
        }
    }
);

/* ===============================
   FLOATING EFFECT (ALWAYS LIVE)
================================ */

gsap.to("#cinematicProduct", {
    y: -15,
    repeat: -1,
    yoyo: true,
    duration: 2.2,
    ease: "sine.inOut"
});

/* ===============================
   SECTION TITLE ANIMATION
================================ */

gsap.from(".section-title", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".section-title",
        start: "top 80%",
        toggleActions: "play reverse play reverse"
    }
});

/* ===============================
   ZIGZAG ABOUT SECTION
================================ */

gsap.utils.toArray(".zigzag-row").forEach(row => {

    const direction = row.classList.contains("reverse") ? 80 : -80;

    gsap.from(row.querySelector(".zigzag-text"), {
        opacity: 0,
        x: direction,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: row,
            start: "top 80%",
            toggleActions: "play reverse play reverse"
        }
    });

    gsap.from(row.querySelector(".zigzag-image"), {
        opacity: 0,
        x: -direction,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: row,
            start: "top 80%",
            toggleActions: "play reverse play reverse"
        }
    });

});
// NEXT LEVEL COUNTER ANIMATION
gsap.utils.toArray(".counter").forEach(counter => {

    let target = +counter.getAttribute("data-target");
    let suffix = counter.getAttribute("data-suffix") || "";
    let statBox = counter.closest(".stat-box");

    let speed = target > 200 ? 2.5 : target > 50 ? 2 : 1.5; // dynamic speed

    let obj = { val: 0 };

    ScrollTrigger.create({
        trigger: statBox,
        start: "top 80%",
        once: true,
        onEnter: () => {

            statBox.classList.add("active");

            gsap.to(obj, {
                val: target,
                duration: speed,
                ease: "power2.out",
                onUpdate: () => {
                    counter.innerText = Math.ceil(obj.val) + suffix;
                },
                onComplete: () => {

                    // Bounce finish effect
                    gsap.fromTo(counter,
                        { scale: 1 },
                        { scale: 1.25, duration: 0.2, yoyo: true, repeat: 1, ease: "power1.inOut" }
                    );

                    // Remove pulse after finish
                    setTimeout(() => {
                        statBox.classList.remove("active");
                    }, 1200);
                }
            });
        }
    });

});
