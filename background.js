let isActive = false;
let startTimestamp = null;
let concentrationLevel = 100;
let totalTrees = 0;
let distractions = 0;

const blockedDomains = [
  'youtube.com',
  'facebook.com',
  'instagram.com',
  'twitter.com',
  'reddit.com',
  'tiktok.com',
  'netflix.com'
];

chrome.runtime.onInstalled.addListener(() => {
  console.log('Focus Forest installed');
  chrome.storage.local.set({
    sessionActive: false,
    sessionData: {},
    distractionSites: blockedDomains
  });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const action = message.action;
  if (action === 'startSession') {
    initializeSession();
    sendResponse({ success: true });
  } else if (action === 'endSession') {
    terminateSession();
    sendResponse({ success: true });
  } else if (action === 'getSessionData') {
    getSessionData().then(data => sendResponse(data));
    return true;
  } else if (action === 'triggerWildfire') {
    activateWildfire();
    sendResponse({ success: true });
  }
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  if (!isActive) return;
  const tab = await chrome.tabs.get(activeInfo.tabId);
  validateUrl(tab.url);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!isActive) return;
  if (changeInfo.url) {
    validateUrl(changeInfo.url);
  }
});

chrome.idle.onStateChanged.addListener((state) => {
  if (!isActive) return;
  if (state === 'idle' || state === 'locked') {
    console.log('User idle - pausing forest growth');
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Focus Forest - Come back!',
      message: 'Your forest growth has paused. Return to continue!'
    });
  }
});

function initializeSession() {
  isActive = true;
  startTimestamp = Date.now();
  concentrationLevel = 100;
  totalTrees = 0;
  distractions = 0;
  
  chrome.storage.local.set({
    sessionActive: true,
    sessionStartTime: startTimestamp,
    focusScore: concentrationLevel,
    treeCount: totalTrees
  });
  
  chrome.idle.setDetectionInterval(60);
}

function terminateSession() {
  isActive = false;
  
  chrome.storage.local.set({
    sessionActive: false,
    lastSessionData: {
      duration: Date.now() - startTimestamp,
      focusScore: concentrationLevel,
      treeCount: totalTrees,
      distractionCount: distractions
    }
  });
  
  startTimestamp = null;
}

async function getSessionData() {
  const data = await chrome.storage.local.get([
    'sessionActive',
    'sessionStartTime',
    'focusScore',
    'treeCount'
  ]);
  
  return {
    active: data.sessionActive || false,
    startTime: data.sessionStartTime || null,
    focusScore: data.focusScore || 100,
    treeCount: data.treeCount || 0
  };
}

function validateUrl(url) {
  if (!url) return;
  
  const isDistraction = blockedDomains.some(site => url.includes(site));
  
  if (isDistraction) {
    distractions++;
    concentrationLevel = Math.max(0, concentrationLevel - 10);
    
    chrome.storage.local.set({ focusScore: concentrationLevel });
    
    chrome.runtime.sendMessage({ action: 'wildfireTriggered' });
    
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.update(tabs[0].id, {
          url: chrome.runtime.getURL('blocked.html')
        });
      }
    });
  }
}

function activateWildfire() {
  console.log('Wildfire triggered!');
}

setInterval(async () => {
  if (isActive) {
    totalTrees++;
    chrome.storage.local.set({ treeCount: totalTrees });
  }
}, 30000);
