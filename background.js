// Clicking the toolbar icon shows or hides the control panel on the current tab.
chrome.action.onClicked.addListener((tab) => {
  if (!tab.id) return;
  chrome.tabs.sendMessage(tab.id, { type: 'toggle-panel' }).catch(() => {
    // Restricted page (for example chrome:// or the Web Store), or the page needs a refresh.
  });
});
