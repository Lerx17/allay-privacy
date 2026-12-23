// Paste your final installer link between the quotes.
const DOWNLOAD_URL = "https://github.com/lerxmahdi/allay-privacy/releases/download/v1.0.0/AllaySetup_1.0.0.exe";

document.documentElement.classList.add("js");
const $ = s => document.querySelector(s);
const menu = $("#menu"), links = $("#links");
const setMenu = open => { links.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!links.classList.contains("open"));
links.onclick = e => { if (e.target.tagName === "A") setMenu(false); };

document.querySelectorAll("[data-download]").forEach(a => {
  if (DOWNLOAD_URL) a.href = DOWNLOAD_URL;
  else a.addEventListener("click", () => $("#note").textContent = "The download link isn’t available yet. Check Telegram for updates.");
});

const box = $("#box");
document.querySelectorAll(".shot").forEach(b => b.onclick = () => {
  const from = b.querySelector("img"), to = box.querySelector("img");
  to.src = from.src; to.alt = from.alt; box.showModal();
});
$("#year").textContent = new Date().getFullYear();
