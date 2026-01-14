let previousActivityTimestamp = Date.now();

const updateActivityTimestamp = () => {
  previousActivityTimestamp = Date.now();
};

document.addEventListener('mousemove', updateActivityTimestamp);
document.addEventListener('keydown', updateActivityTimestamp);
document.addEventListener('click', updateActivityTimestamp);

setInterval(() => {
  const inactivityDuration = Date.now() - previousActivityTimestamp;
  if (inactivityDuration > 300000) {
    chrome.runtime.sendMessage({ action: 'userInactive' });
  }
}, 60000);

console.log('Focus Forest content script loaded');
