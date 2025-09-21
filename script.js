
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
});

const ball = document.getElementById('cord-ball');
const line = document.getElementById('cord-line');
const audio = document.getElementById('romantic-audio');

let isDragging = false;
let dragOffset = { x: 0, y: 0 };

let pos = { x: 100, y: 180 };
let vel = { x: 0, y: 0 };

const origin = { x: 100, y: 0 };
const length = 180;
const gravity = 0.5;
const damping = 0.98; 

let canToggle = true; // evita que se repita el toggle muchas veces

// Arrastrar el cordón
ball.addEventListener('mousedown', (e) => {
  isDragging = true;
  dragOffset.x = e.clientX - pos.x;
  dragOffset.y = e.clientY - pos.y;
});

document.addEventListener('mousemove', (e) => {
  if (isDragging) {
    pos.x = e.clientX - dragOffset.x;
    pos.y = e.clientY - dragOffset.y;

    // limitar a la longitud del cordón
    let dx = pos.x - origin.x;
    let dy = pos.y - origin.y;
    let dist = Math.sqrt(dx*dx + dy*dy);
    if(dist > length){
      let factor = length / dist;
      pos.x = origin.x + dx * factor;
      pos.y = origin.y + dy * factor;
    }
  }
});

document.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
  }
});

// Animación péndulo
function animate(){
  if(!isDragging){
    let dx = pos.x - origin.x;
    let dy = pos.y - origin.y;
    let dist = Math.sqrt(dx*dx + dy*dy);

    if(dist > 0){
      let nx = dx / dist;
      let ny = dy / dist;

      let accX = -ny * gravity * (dx / length);
      let accY = nx * gravity * (dx / length);

      vel.x += accX;
      vel.y += accY;

      vel.x *= damping;
      vel.y *= damping;

      pos.x += vel.x;
      pos.y += vel.y;

      let dx2 = pos.x - origin.x;
      let dy2 = pos.y - origin.y;
      let dist2 = Math.sqrt(dx2*dx2 + dy2*dy2);
      if(dist2 > length){
        let factor = length / dist2;
        pos.x = origin.x + dx2 * factor;
        pos.y = origin.y + dy2 * factor;
      }
    }
  }

  // --- ✅ Toggle solo cuando el cordón toca la parte de arriba ---
  if (pos.y <= origin.y + 5) {  // zona cercana al origen
    if (canToggle) {
      if (audio.paused) {
        audio.play().catch(err => console.log("Error al reproducir:", err));
      } else {
        audio.pause();
      }
      canToggle = false; // bloquear hasta que vuelva a bajar
    }
  } else {
    canToggle = true; // cuando baje, se resetea para permitir el próximo toggle
  }

  // actualizar posiciones gráficas
  ball.setAttribute('cx', pos.x);
  ball.setAttribute('cy', pos.y);
  line.setAttribute('x2', pos.x);
  line.setAttribute('y2', pos.y);

  requestAnimationFrame(animate);
}

animate();
