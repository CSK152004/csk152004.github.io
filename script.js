const year = document.getElementById('year');
year.textContent = new Date().getFullYear();

const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// Subtle particle field: visual only, deliberately low-key so the site stays academic.
const canvas = document.getElementById('field');
const ctx = canvas.getContext('2d');
let w, h, dpr, particles = [];

function resize(){
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth; h = window.innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count = Math.min(85, Math.floor((w*h)/18000));
  particles = Array.from({length:count}, () => ({
    x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.2+.25,
    vx:(Math.random()-.5)*.09,vy:(Math.random()-.5)*.09,a:Math.random()*.45+.08
  }));
}
function draw(){
  ctx.clearRect(0,0,w,h);
  for(const p of particles){
    p.x += p.vx; p.y += p.vy;
    if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(210,225,216,${p.a})`;ctx.fill();
  }
  requestAnimationFrame(draw);
}
resize();draw();window.addEventListener('resize',resize);


// Quantum Escape preview: play once when it scrolls into view, then return to frame 1.
const quantumPreview = document.getElementById("quantum-preview");
if (quantumPreview) {
  let hasPlayed = false;

  const quantumObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasPlayed) {
        hasPlayed = true;
        quantumPreview.currentTime = 0;
        quantumPreview.play().catch(() => {});
      }
    });
  }, { threshold: 0.45 });

  quantumObserver.observe(quantumPreview);

  quantumPreview.addEventListener("ended", () => {
    quantumPreview.currentTime = 0;
    quantumPreview.pause();
  });
}
