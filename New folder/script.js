// Interactive particle network in red 

const canvas = document.getElementById("particle-canvas"); 
const ctx = canvas.getContext("2d"); 

canvas.width = window.innerWidth; 
canvas.height = window.innerHeight; 

let particlesArray = []; 
const numParticles = 100; 
const mouseRadius = 100; // interaction distance

// Track mouse position 
let mouse = { x: null, y: null }; 
window.addEventListener("mousemove", function(e) { 
  mouse.x = e.x; 
  mouse.y = e.y; 
}); 

// Particle object 
class Particle { 
  constructor(x, y, dx, dy, size) { 
    this.x = x; 
    this.y = y; 
    this.dx = dx; 
    this.dy = dy; 
    this.size = size; 
  } 

  draw() { 
    ctx.beginPath(); 
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false); 
    ctx.fillStyle = "red"; 
    ctx.fill(); 
  } 

  update() { 
    if (this.x + this.size > canvas.width || this.x - this.size < 0) { 
      this.dx = -this.dx; 
    } 
    if (this.y + this.size > canvas.height || this.y - this.size < 0) { 
      this.dy = -this.dy; 
    } 

    this.x += this.dx; 
    this.y += this.dy; 

    // Mouse interaction (repel effect)
    let dxMouse = this.x - mouse.x;
    let dyMouse = this.y - mouse.y;
    let dist = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

    if (dist < mouseRadius) {
      let angle = Math.atan2(dyMouse, dxMouse);
      let force = (mouseRadius - dist) / mouseRadius; // stronger when closer
      let moveX = Math.cos(angle) * force * 3; // adjust multiplier for strength
      let moveY = Math.sin(angle) * force * 3;

      this.x += moveX;
      this.y += moveY;
    }

    this.draw(); 
  } 
} 

// Initialize 
function init() { 
  particlesArray = []; 
  for (let i = 0; i < numParticles; i++) { 
    let size = 2; 
    let x = Math.random() * (canvas.width - size * 2) + size; 
    let y = Math.random() * (canvas.height - size * 2) + size; 
    let dx = (Math.random() - 0.5) * 1.2; 
    let dy = (Math.random() - 0.5) * 1.2; 
    particlesArray.push(new Particle(x, y, dx, dy, size)); 
  } 
} 

// Connect particles 
function connect() { 
  for (let a = 0; a < particlesArray.length; a++) { 
    for (let b = a; b < particlesArray.length; b++) { 
      let dist = ((particlesArray[a].x - particlesArray[b].x) ** 2) + 
                 ((particlesArray[a].y - particlesArray[b].y) ** 2); 

      if (dist < 12000) { 
        ctx.strokeStyle = "rgba(255, 0, 0, 0.2)"; 
        ctx.lineWidth = 1; 
        ctx.beginPath(); 
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y); 
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y); 
        ctx.stroke(); 
      } 
    } 
  } 
} 

// Animate 
function animate() { 
  requestAnimationFrame(animate); 
  ctx.clearRect(0, 0, canvas.width, canvas.height); 

  particlesArray.forEach(p => p.update()); 
  connect(); 
} 

// Resize 
window.addEventListener("resize", function() { 
  canvas.width = window.innerWidth; 
  canvas.height = window.innerHeight; 
  init(); 
}); 

// Start 
init(); 
animate();
