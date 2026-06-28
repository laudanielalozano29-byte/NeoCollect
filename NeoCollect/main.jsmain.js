// ══════════════════════════════════════════════
//  NEOCOLLECT — main.js
// ══════════════════════════════════════════════

/* ── Partículas ── */
(function() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, dots = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function rand(a, b) { return a + Math.random() * (b - a); }

  for (let i = 0; i < 90; i++) {
    dots.push({
      x: rand(0, W), y: rand(0, H),
      r: rand(.5, 2.5),
      vx: rand(-.25, .25), vy: rand(-.35, -.05),
      alpha: rand(.2, .7),
      color: Math.random() > .5 ? '139,43,226' : '0,245,255'
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -5) { d.y = H + 5; d.x = rand(0, W); }
      if (d.x < -5) d.x = W + 5;
      if (d.x > W + 5) d.x = -5;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${d.color},${d.alpha})`;
      ctx.fill();
    });

    // draw faint connection lines
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          const alpha = (1 - dist / 120) * .12;
          ctx.strokeStyle = `rgba(139,43,226,${alpha})`;
          ctx.lineWidth = .5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Mobile menu ── */
function toggleMenu() {
  const nav = document.querySelector('.main-nav');
  nav.classList.toggle('open');
}

/* ── Skill bars animation on scroll ── */
function animateSkills() {
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach(el => {
    const target = el.getAttribute('data-width');
    if (target) el.style.width = target;
  });
}

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) animateSkills(); });
}, { threshold: .2 });
const skillsSection = document.querySelector('.skills-grid');
if (skillsSection) skillObserver.observe(skillsSection);

/* ── Card hover glow ── */
document.querySelectorAll('.card, .event-card, .promo-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - .5) * 12;
    const y = ((e.clientY - r.top)  / r.height - .5) * 12;
    card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Form submit ── */
const orderForm = document.getElementById('orderForm');
if (orderForm) {
  orderForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = orderForm.querySelector('.btn-primary');
    btn.textContent = '✅ ¡Pedido enviado!';
    btn.style.background = 'linear-gradient(135deg,#1a7a0a,#39FF14)';
    setTimeout(() => {
      btn.textContent = 'Enviar pedido';
      btn.style.background = '';
      orderForm.reset();
    }, 3000);
  });
}

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('.card, .event-card, .promo-card, .cv-item');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: .1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  revealObserver.observe(el);
});