function updateClock() {
  const now = new Date();

  // Relógio digital (hora:minuto:segundo)
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('digitalClock').textContent = `${hours}:${minutes}:${seconds}`;

  // Relógio analógico
  const hourDeg = (now.getHours() % 12) * 30 + (now.getMinutes() / 2);
  const minuteDeg = now.getMinutes() * 6;
  const secondDeg = now.getSeconds() * 6;

  document.getElementById('hourHand').style.transform = `rotate(${hourDeg}deg)`;
  document.getElementById('minuteHand').style.transform = `rotate(${minuteDeg}deg)`;
  document.getElementById('secondHand').style.transform = `rotate(${secondDeg}deg)`;
}

// Criar os pontos representando os números
function createDots() {
  const clock = document.getElementById('analogClock');
  const radius = 115; // distância do centro
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30) * (Math.PI / 180); // converter para radianos
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.style.transform = `translate(${x}px, ${y}px)`;
    clock.appendChild(dot);
  }
}

createDots();
setInterval(updateClock, 1000);
updateClock();

