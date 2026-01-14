let previousActivityTimestamp = Date.now();
let inactivityMonitor: number | null = null;

const notifyActivity = (activityType: 'mouse' | 'keyboard' | 'scroll'): void => {
  const currentTime = Date.now();
  if (currentTime - previousActivityTimestamp < 1000) {
    return;
  }
  
  previousActivityTimestamp = currentTime;
  
  chrome.runtime.sendMessage({
    action: 'userActivity',
    eventType: activityType,
    data: { timestamp: currentTime }
  }).catch(() => {
  });
};

let scrollDebounce: number | null = null;

document.addEventListener('mousemove', () => notifyActivity('mouse'));
document.addEventListener('keydown', () => notifyActivity('keyboard'));
document.addEventListener('click', () => notifyActivity('mouse'));

document.addEventListener('scroll', () => {
  if (scrollDebounce) {
    clearTimeout(scrollDebounce);
  }
  scrollDebounce = window.setTimeout(() => {
    notifyActivity('scroll');
  }, 100);
});

document.addEventListener('visibilitychange', () => {
  const isVisible = !document.hidden;
  chrome.runtime.sendMessage({
    action: 'userActivity',
    eventType: 'tab_switch',
    data: { visible: isVisible }
  }).catch(() => {
  });
});

function beginInactivityCheck(): void {
  if (inactivityMonitor) {
    return;
  }
  
  inactivityMonitor = window.setInterval(() => {
    const inactiveDuration = Date.now() - previousActivityTimestamp;
    
    if (inactiveDuration > 300000) {
      chrome.runtime.sendMessage({
        action: 'userActivity',
        eventType: 'keyboard',
        data: { inactive: true, duration: inactiveDuration }
      }).catch(() => {
      });
    }
  }, 60000);
}

beginInactivityCheck();

console.log('Focus Forest content script loaded');

