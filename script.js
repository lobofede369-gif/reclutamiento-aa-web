const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

  revealItems.forEach((item) => observer.observe(item));

  const whatsappFloat = document.querySelector('.whatsapp-float');
  const endZones = document.querySelectorAll('.contact-section, footer');
  if (whatsappFloat && endZones.length) {
    const visibleEndZones = new Set();
    const endObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleEndZones.add(entry.target);
        else visibleEndZones.delete(entry.target);
      });
      whatsappFloat.classList.toggle('is-hidden', visibleEndZones.size > 0);
    }, { threshold: 0.08 });
    endZones.forEach((zone) => endObserver.observe(zone));
  }
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
