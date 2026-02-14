let teleportCount = 0;

function goToQ1() {
  document.getElementById('screen0').classList.add('hidden');
  document.getElementById('q1').classList.remove('hidden');
}

function goToQ2() {
  document.getElementById('q1').classList.add('hidden');
  document.getElementById('q2').classList.remove('hidden');
}

function goToQ3() {
  document.getElementById('q2').classList.add('hidden');
  document.getElementById('q3').classList.remove('hidden');
}

function showFinal() {
  document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden'));
  
  const finalScreen = document.getElementById('finalScreen');
  finalScreen.classList.remove('hidden');

  if (!finalScreen.querySelector('video')) {
    const video = document.createElement('video');
    video.src = 'final-video.mp4';
    video.controls = true;
    video.style.width = '100%';
    video.style.maxWidth = '500px';
    video.style.borderRadius = '8px';
    video.style.marginTop = '20px';
    
    finalScreen.appendChild(video);
    
    video.play().catch(e => console.log("Авто-воспроизведение заблокировано:", e));
  }
}

function handleNoQ1() {
  const screen = document.getElementById('q1');
  screen.innerHTML = `
    <div class="text">Ну, значит останемся cayoone и aYave, давай дальше.</div>
    <button class="btn btn-main" onclick="goToQ2()">ОК</button>
  `;
}

function handleNoQ2() {
  const screen = document.getElementById('q2');
  screen.innerHTML = `
    <div class="text">Я тебя услышал, родная</div>
    <button class="btn btn-main" onclick="goToQ3()">ОК</button>
  `;
}

document.getElementById('trapBtn').onmouseover = function(e) {
  const btn = e.target;
  const container = document.getElementById('q3Btns');
  
  const rect = btn.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();
  const oldX = rect.left - containerRect.left + container.scrollLeft;
  const oldY = rect.top - containerRect.top + container.scrollTop;

  const btnWidth = btn.offsetWidth;
  const btnHeight = btn.offsetHeight;
  const containerWidth = container.offsetWidth;
  const containerHeight = container.offsetHeight;

  const maxX = containerWidth - btnWidth;
  const maxY = containerHeight - btnHeight;

  if (maxX <= 0 || maxY <= 0) return;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;

  const sound = document.getElementById('missSound');
  sound.currentTime = 0;
  sound.volume = 0.25;
  sound.play().catch(() => {});

  const missText = document.createElement('div');
  missText.textContent = 'MISS';
  missText.style.position = 'absolute';
  missText.style.left = `${oldX}px`;
  missText.style.top = `${oldY}px`;
  missText.style.fontFamily = "'Bebas Neue', sans-serif";
  missText.style.fontSize = '40px';
  missText.style.color = '#ff4655';
  missText.style.opacity = '1';
  missText.style.pointerEvents = 'none';
  missText.style.textShadow = '0 0 10px rgba(255, 70, 85, 0.8)';
  missText.style.zIndex = '10';
  container.appendChild(missText);

  setTimeout(() => {
    missText.style.transition = 'opacity 0.5s';
    missText.style.opacity = '0';
    setTimeout(() => {
      if (missText.parentNode) missText.parentNode.removeChild(missText);
    }, 500);
  }, 300);

  teleportCount++;
  if (teleportCount === 3) {
    const screen = document.getElementById('q3');
    if (!screen.querySelector('.mock')) {
      const mock = document.createElement('div');
      mock.className = 'mock';
      mock.style.color = '#ff4655';
      mock.style.marginTop = '20px';
      mock.style.fontSize = '20px';
      mock.textContent = 'Че, не нажимается красная кнопочка, да?';
      screen.appendChild(mock);
    }
  }

  btn.style.pointerEvents = 'none';
  setTimeout(() => {
    btn.style.pointerEvents = 'auto';
  }, 50);
};


