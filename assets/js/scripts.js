document.addEventListener('DOMContentLoaded', () => {
    // Initialize GSAP
    gsap.registerPlugin(ScrollTrigger);

    // Prepare hero lines for animation once on load
    const heroLines = document.querySelectorAll('.hero-title .line');
    heroLines.forEach(line => {
        const text = line.innerText;
        line.innerHTML = `<div class="inner-line">${text}</div>`;
    });

    let scrollTriggers = [];

    // Central animation function called per page route
    function initAnimations(hash) {
        // Kill previous triggers to prevent layout bugs when switching display states
        scrollTriggers.forEach(st => st.kill());
        scrollTriggers = [];

        if (hash === '#manifesto') {
            const lines = document.querySelectorAll('#page-manifesto .inner-line');
            if (lines.length > 0) {
                gsap.fromTo(lines, 
                    { y: '100%', skewY: 5 },
                    { y: '0%', skewY: 0, duration: 1.2, ease: 'power4.out', stagger: 0.15, delay: 0.2 }
                );
            }

            gsap.fromTo('.hero-sub', 
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.8 }
            );

            const mBlocks = document.querySelectorAll('.m-block');
            mBlocks.forEach(block => {
                const st = ScrollTrigger.create({
                    trigger: block,
                    start: 'top 85%',
                    animation: gsap.fromTo(block, 
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
                    )
                });
                scrollTriggers.push(st);
            });
        }

        if (hash === '#menu') {
            const categories = document.querySelectorAll('#page-menu .menu-category');
            categories.forEach(category => {
                const items = category.querySelectorAll('.menu-item');
                const st = ScrollTrigger.create({
                    trigger: category,
                    start: 'top 85%',
                    animation: gsap.fromTo(items,
                        { opacity: 0, x: -30 },
                        { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
                    )
                });
                scrollTriggers.push(st);
            });
        }
    }

    // Color changing logic on menu hover
    const hoverColors = ['#be38f3', '#3a88fe', '#00c7fc'];
    const menuItems = document.querySelectorAll('.menu-item');

    menuItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            const hoverColor = hoverColors[index % hoverColors.length];
            item.style.backgroundColor = hoverColor;
            item.style.borderColor = hoverColor;
            item.style.color = '#fff995'; // Maintain contrast on hover
        });

        item.addEventListener('mouseleave', () => {
            item.style.backgroundColor = '';
            item.style.borderColor = '';
            item.style.color = '';
        });
    });

    // SPA Hash Router logic to manage "Satellite Pages"
    function showPage(hash) {
        // Default route
        if (!hash || hash === '#') hash = '#manifesto';

        // Update Navigation Active State
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.style.display = 'none';
            p.classList.remove('active');
        });

        // Show target page
        const targetPage = document.querySelector(`.page[data-route="${hash}"]`);
        if (targetPage) {
            targetPage.style.display = 'block';
            // Force a reflow to restart CSS transitions
            void targetPage.offsetWidth;
            targetPage.classList.add('active');
            
            // Refresh GSAP
            initAnimations(hash);
            window.scrollTo(0, 0);
        }
    }

    // Intercept hash changes gracefully
    window.addEventListener('hashchange', (e) => {
        e.preventDefault();
        showPage(window.location.hash);
    });

    // Initialize active page on load
    showPage(window.location.hash);
});
