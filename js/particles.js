/* ===========================
   MOVING PARTICLE BACKGROUND
=========================== */

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
});

// ---- Particle settings ----
const PARTICLE_COUNT = 80;
const CONNECTION_DIST = 120;
const particles = [];

const COLORS = [
  '139,92,246',   // purple
  '59,130,246',   // blue
  '168,85,247',   // light purple
];

// Create particles
for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 2.5 + 0.8,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.5 + 0.2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  });
}

// Mouse interaction
let mouse = { x: null, y: null, radius: 150 };

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

// Draw connection lines between nearby particles
function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONNECTION_DIST) {
        const opacity = 0.18 * (1 - dist / CONNECTION_DIST);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(139,92,246,${opacity})`;
        ctx.lineWidth = 0.6;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

// Main animation loop
function animate() {
  ctx.clearRect(0, 0, W, H);

  for (const p of particles) {
    // Mouse repulsion
    if (mouse.x !== null) {
      const mx = p.x - mouse.x;
      const my = p.y - mouse.y;
      const md = Math.sqrt(mx * mx + my * my);
      if (md < mouse.radius) {
        const force = (mouse.radius - md) / mouse.radius;
        p.x += mx * force * 0.03;
        p.y += my * force * 0.03;
      }
    }

    // Move particle
    p.x += p.dx;
    p.y += p.dy;

    // Bounce off edges
    if (p.x <= 0 || p.x >= W) p.dx *= -1;
    if (p.y <= 0 || p.y >= H) p.dy *= -1;

    // Draw particle
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fill();
  }

  drawLines();
  requestAnimationFrame(animate);
}

animate();
