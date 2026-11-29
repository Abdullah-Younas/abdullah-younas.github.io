const links = [...document.querySelectorAll('.nav a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
function updateNavigation() {
    let current = '';
    for (const section of sections) {
        if (section.getBoundingClientRect().top <= 150) current = '#' + section.id;
    }
    if (sections.length && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = '#' + sections.at(-1).id;
    links.forEach(link => link.classList.toggle('active', link.hash === current));
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.08 });
    document.querySelectorAll('.section h2, .bio, .work-item, .paper-list, .news-list article, .archive-link').forEach(el => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
            el.classList.add('reveal-ready');
            observer.observe(el);
        }
    });
}
