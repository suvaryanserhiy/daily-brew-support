// Daily Brew's Apple ID from App Store Connect (App Information › Apple ID). While empty, the download button stays hidden.
const APP_ID = "";
if (APP_ID) for (const row of document.querySelectorAll("[data-app-store]")) { row.querySelector("a").href = `https://apps.apple.com/app/id${APP_ID}`; row.hidden = false; }
