// Sets up a new custom panel in the DevTools window
chrome.devtools.panels.create("Milksteak", null, "index.html");
chrome.devtools.network.onRequestFinished.addListener(
    function (request) {
        console.log("REQUEST sent", request.request);
        console.log("RESPONSE received", request.response);
    }
);

// Add event handlers to various HTML elements here
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("sample").addEventListener("click", sendSampleRequest);      
    document.getElementById("har").addEventListener("click", showHAR);      
});

async function sendSampleRequest() {
    const url = "https://raw.githubusercontent.com/daniel-tran/steam-points-shop-search/refs/heads/main/tsconfig.json";
    const headers = {};
    const req = await fetch(url, {method: "GET", headers: headers});
    const resp = await req.json();
    console.log("CUSTOM RESPONSE received", resp);
}

function showHAR() {
    console.log("About to show current HAR entries...");
    chrome.devtools.network.getHAR(function(result) {
        console.log("HAR log", result.entries);
    });
}