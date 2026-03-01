const API_URL = "http://localhost:8000";

// Listen for tab updates to scan URLs
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url && !tab.url.startsWith('chrome://')) {
        scanUrl(tab.url, tabId);
    }
});

async function scanUrl(url, tabId) {
    try {
        const response = await fetch(`${API_URL}/scan-url`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: url,
                metadata: { source: "browser_extension", tabId }
            })
        });

        if (response.ok) {
            const result = await response.json();

            // If threat found, send message to popup or inject warning
            if (result.threat_found) {
                chrome.action.setBadgeText({ text: "!", tabId });
                chrome.action.setBadgeBackgroundColor({ color: "#ef4444", tabId });
                console.warn("GuardianAI flagged URL:", url, result.flags);

                // Broadcast to local dashboard if open (simulated via hackathon shortcut)
                // In reality, dashboard relies on polling backend or websockets
            } else {
                chrome.action.setBadgeText({ text: "✓", tabId });
                chrome.action.setBadgeBackgroundColor({ color: "#10b981", tabId });
            }
        }
    } catch (error) {
        console.error("GuardianAI Background Error:", error);
    }
}
