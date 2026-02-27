window.addEventListener('load', () => {
    // =========================================================================
    // GSAP Plugins
    // =========================================================================
    gsap.registerPlugin(ScrollTrigger);

    // =========================================================================
    // Lenis Smooth Scroll
    // =========================================================================
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // =========================================================================
    // Scroll-triggered reveals (class toggle — CSS handles animation)
    // =========================================================================
    const revealEls = document.querySelectorAll('.glass-card, .section-title, .skill-category');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealEls.forEach(el => observer.observe(el));

    // =========================================================================
    // Custom Cursor
    // =========================================================================
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.12 });
            gsap.to(cursorFollower, { x: e.clientX, y: e.clientY, duration: 0.38 });

            const xMove = (e.clientX - window.innerWidth / 2) * 0.04;
            const yMove = (e.clientY - window.innerHeight / 2) * 0.04;
            gsap.to('.bg-animation', { x: xMove, y: yMove, duration: 2, ease: 'power2.out' });
        });

        document.querySelectorAll('.hover-target').forEach(target => {
            target.addEventListener('mouseenter', () => {
                cursor.classList.add('hovering');
                cursorFollower.classList.add('hovering');
                gsap.to(cursorFollower, { scale: 1.5, duration: 0.3 });
            });
            target.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovering');
                cursorFollower.classList.remove('hovering');
                gsap.to(cursorFollower, { scale: 1, duration: 0.3 });
            });
        });
    }

    // =========================================================================
    // Magnetic Elements
    // =========================================================================
    document.querySelectorAll('.magnetic').forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            gsap.to(el, {
                x: (e.clientX - rect.left - rect.width / 2) * 0.4,
                y: (e.clientY - rect.top - rect.height / 2) * 0.4,
                duration: 0.3,
                ease: 'power2.out',
            });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        });
    });

    // =========================================================================
    // 3D Tilt Cards
    // =========================================================================
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            gsap.to(card, {
                rotateX: ((e.clientY - rect.top) - rect.height / 2) / 10,
                rotateY: (rect.width / 2 - (e.clientX - rect.left)) / 10,
                duration: 0.4,
                ease: 'power2.out',
            });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' });
        });
    });

    // =========================================================================
    // Parallax on scroll
    // =========================================================================
    document.querySelectorAll('.parallax').forEach(item => {
        const speed = parseFloat(item.dataset.speed) || 0.1;
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            },
            y: 80 * speed,
            ease: 'none',
        });
    });

    ScrollTrigger.refresh();
});
