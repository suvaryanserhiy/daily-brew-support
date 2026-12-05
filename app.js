// Daily Brew's Apple ID from App Store Connect (App Information › Apple ID). While empty, the download button stays hidden.
const APP_ID = "6840952686";
if (APP_ID) for (const row of document.querySelectorAll("[data-app-store]")) { row.querySelector("a").href = `https://apps.apple.com/app/id${APP_ID}`; row.hidden = false; }
// Close the language menu on an outside click or Escape.
const langMenu = document.querySelector("details.lang");
if (langMenu) {
  document.addEventListener("click", (e) => { if (!langMenu.contains(e.target)) langMenu.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && langMenu.open) { langMenu.open = false; langMenu.querySelector("summary").focus(); } });
}
