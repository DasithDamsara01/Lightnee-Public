/*! Lightnee • © 2026 Dasith Damsara */
(()=>{const e=document.getElementById("bootStatus");document.getElementById("reloadLogin").onclick=()=>location.reload();const t=t=>{e.hidden||(e.setAttribute("data-failed","yes"),e.textContent=t,document.getElementById("reloadLogin").hidden=!1)};for(const e of document.querySelectorAll(".auth-wrapper form"))e.addEventListener("submit",e=>e.preventDefault());"file:"===location.protocol?t("Open Start-Lightnee.cmd on Windows with Python 3, or use your HTTPS site."):(window.addEventListener("error",()=>t("Lightnee could not start. Check the uploaded files and your internet connection, then reload."),{once:!0}),setTimeout(()=>t("Could not load Firebase. Check your internet connection and reload."),15e3))})(),window.addEventListener("keydown",function(e){if("string"!=typeof e.key)return;const t=e.key.toLowerCase(),n=e.ctrlKey||e.metaKey;("f12"===t||n&&"u"===t||n&&e.shiftKey&&["i","j","c"].includes(t)||e.metaKey&&e.altKey&&["i","j","c","u"].includes(t))&&(e.preventDefault(),e.stopPropagation())},!0),window.addEventListener("contextmenu",e=>{e.target.closest?.('input,textarea,[contenteditable="true"]')||e.preventDefault()},!0);
// Lightnee floating calls: only the call dialog is non-modal.
(() => {
 const original = HTMLDialogElement.prototype.showModal;
 HTMLDialogElement.prototype.showModal = function(...args) {
   if (this.id !== 'lc') return original.apply(this,args);
   if (!this.open) this.show();
 };
})();
