document.addEventListener('DOMContentLoaded', () => {
  // Glitch effect on logo
  const logo = document.querySelector('.site-logo');
  if (logo) {
    setInterval(() => {
      logo.classList.add('glitch');
      setTimeout(() => logo.classList.remove('glitch'), 300);
    }, 5000);
  }

  // Neon cursor trail
  const trail = [];
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `position:fixed;width:${8-i}px;height:${8-i}px;border-radius:50%;background:rgba(0,255,136,${0.6 - i*0.07});pointer-events:none;z-index:9999;transition:transform 0.1s;`;
    document.body.appendChild(dot);
    trail.push({ el: dot, x: 0, y: 0 });
  }

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  function animateTrail() {
    let x = mouseX, y = mouseY;
    trail.forEach((dot, i) => {
      dot.el.style.left = (x - dot.el.offsetWidth/2) + 'px';
      dot.el.style.top = (y - dot.el.offsetHeight/2) + 'px';
      const next = trail[i + 1] || trail[i];
      x += (next.x - x) * 0.4;
      y += (next.y - y) * 0.4;
      dot.x = x; dot.y = y;
    });
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Scroll animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
  });
});
