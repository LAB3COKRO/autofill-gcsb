chrome.runtime.onInstalled.addListener(() => {
    console.log("Chrome Autofill Extension installed.");
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "autofill") {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            chrome.tabs.sendMessage(tabs[0].id, { action: "startAutofill" });
        });
    }
});