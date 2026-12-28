import { toast } from "./lib/components.min.js";

const SERVER_ADDRESS = "play.xodeonlabs.be";

const copyButtons = [
  document.getElementById("copyAddress"),
  document.getElementById("copyAddressBottom")
].filter(Boolean);

async function copyServerAddress() {
  const feedback = document.getElementById("copyFeedback");
  try {
    await navigator.clipboard.writeText(SERVER_ADDRESS);
    if (feedback) feedback.textContent = "Adresse copiée. À coller dans Minecraft Java.";
    toast("Adresse copiée", { icon: "check" });
  } catch {
    if (feedback) feedback.textContent = `Adresse du serveur : ${SERVER_ADDRESS}`;
    toast(`Adresse : ${SERVER_ADDRESS}`, { icon: "info" });
  }
}
copyButtons.forEach(button => button.addEventListener("click", copyServerAddress));

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
