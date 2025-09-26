document.getElementById('autofillBtn').addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0].id, {action: "startAutofill"}, function(response) {
            document.getElementById('status').textContent = response && response.status === 'success' ? 'Form diisi!' : 'Gagal mengisi form.';
        });
    });
});