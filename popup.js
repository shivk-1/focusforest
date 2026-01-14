const startButton = document.getElementById('startBtn');
const endButton = document.getElementById('endBtn');
const timeDisplay = document.getElementById('sessionTime');
const scoreDisplay = document.getElementById('focusScore');
const countDisplay = document.getElementById('treeCount');
const canvas = document.getElementById('forestCanvas');
const ctx = canvas.getContext('2d');
const warningElement = document.getElementById('wildfire-warning');

let currentSession = {};
let refreshTimer = null;

document.addEventListener('DOMContentLoaded', async () => {
  await refreshSessionData();
  setupCanvas();
  beginRefreshCycle();
});

startButton.addEventListener('click', async () => {
  await chrome.runtime.sendMessage({ action: 'startSession' });
  startButton.classList.add('hidden');
  endButton.classList.remove('hidden');
  await refreshSessionData();
});

endButton.addEventListener('click', async () => {
  await chrome.runtime.sendMessage({ action: 'endSession' });
  endButton.classList.add('hidden');
  startButton.classList.remove('hidden');
  await refreshSessionData();
  resetCanvas();
});

async function refreshSessionData() {
  const response = await chrome.runtime.sendMessage({ action: 'getSessionData' });
  currentSession = response;
  
  if (currentSession.active) {
    startButton.classList.add('hidden');
    endButton.classList.remove('hidden');
  } else {
    startButton.classList.remove('hidden');
    endButton.classList.add('hidden');
  }
  
  refreshDisplay();
}

function refreshDisplay() {
  if (currentSession.active && currentSession.startTime) {
    const elapsed = Date.now() - currentSession.startTime;
    timeDisplay.textContent = formatDuration(elapsed);
  } else {
    timeDisplay.textContent = '00:00:00';
  }
  
  scoreDisplay.textContent = `${currentSession.focusScore || 100}%`;
  countDisplay.textContent = currentSession.treeCount || 0;
  
  if (currentSession.active) {
    drawForest();
  }
}

function formatDuration(ms) {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor(ms / (1000 * 60 * 60));
  
  return `${zeroPad(hours)}:${zeroPad(minutes)}:${zeroPad(seconds)}`;
}

function zeroPad(num) {
  return String(num).padStart(2, '0');
}

function beginRefreshCycle() {
  refreshTimer = setInterval(async () => {
    await refreshSessionData();
  }, 1000);
}

function setupCanvas() {
  ctx.fillStyle = '#87CEEB';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.fillStyle = '#90EE90';
  ctx.fillRect(0, canvas.height - 100, canvas.width, 100);
}

function drawForest() {
  resetCanvas();
  
  const treeCount = currentSession.treeCount || 0;
  for (let i = 0; i < Math.min(treeCount, 20); i++) {
    renderTree(50 + (i % 10) * 35, 250 - Math.floor(i / 10) * 80);
  }
  
  for (let i = 0; i < Math.floor(treeCount / 5); i++) {
    renderAnimal(100 + i * 80, 260);
  }
  
  if (currentSession.focusScore < 70) {
    warningElement.classList.remove('hidden');
    renderFire();
  } else {
    warningElement.classList.add('hidden');
  }
}

function renderTree(x, y) {
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(x - 5, y - 30, 10, 30);
  
  ctx.fillStyle = '#228B22';
  ctx.beginPath();
  ctx.arc(x, y - 35, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 10, y - 30, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 10, y - 30, 12, 0, Math.PI * 2);
  ctx.fill();
}

function renderAnimal(x, y) {
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(x, y - 10, 20, 10);
  ctx.fillRect(x + 5, y - 15, 10, 5);
}

function renderFire() {
  const firePositions = [[350, 250], [320, 260], [340, 240]];
  
  firePositions.forEach(([x, y]) => {
    ctx.fillStyle = 'rgba(255, 69, 0, 0.7)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + 15);
    ctx.lineTo(x + 5, y + 15);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = 'rgba(255, 215, 0, 0.7)';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  });
}

function resetCanvas() {
  ctx.fillStyle = '#87CEEB';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.fillStyle = '#90EE90';
  ctx.fillRect(0, canvas.height - 100, canvas.width, 100);
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'wildfireTriggered') {
    warningElement.classList.remove('hidden');
    setTimeout(() => {
      warningElement.classList.add('hidden');
    }, 3000);
  }
});
