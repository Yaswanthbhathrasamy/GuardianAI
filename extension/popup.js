document.addEventListener("DOMContentLoaded", () => {
    const dashboardBtn = document.getElementById("dashboardBtn");

    dashboardBtn.addEventListener("click", () => {
        // Open the local React dashboard
        chrome.tabs.create({ url: "http://localhost:5173" });
    });

    // Optionally ping background pages here or ask for current stats
});
