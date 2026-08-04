/*
  EDIT THESE TWO VALUES WHEN NEEDED.
  The website automatically uses them everywhere.
*/
const SITE_CONFIG = {
  serverAddress: "broscord.online",
  discordUrl: "https://discord.gg/d7bEH2pMGq"
};

const $all = (selector) => Array.from(document.querySelectorAll(selector));
const toast = document.querySelector("[data-toast]");

function applySiteConfig() {
  $all("[data-server-address]").forEach((element) => {
    element.textContent = SITE_CONFIG.serverAddress;
  });

  $all("[data-discord-link]").forEach((element) => {
    element.href = SITE_CONFIG.discordUrl;
  });
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

async function copyServerAddress() {
  try {
    await navigator.clipboard.writeText(SITE_CONFIG.serverAddress);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = SITE_CONFIG.serverAddress;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }

  showToast(`${SITE_CONFIG.serverAddress} copied!`);
}

function setStatusState({ online, onlinePlayers, maxPlayers, version }) {
  const dot = document.querySelector("[data-status-dot]");
  const fullText = document.querySelector("[data-status-text]");
  const shortText = document.querySelector("[data-status-short]");
  const playerCount = document.querySelector("[data-player-count]");
  const playerRatio = document.querySelector("[data-player-ratio]");
  const versionText = document.querySelector("[data-version]");

  dot?.classList.remove("online", "offline");
  dot?.classList.add(online ? "online" : "offline");

  if (fullText) fullText.textContent = online ? "Server is online" : "Server is offline";
  if (shortText) shortText.textContent = online ? "Online" : "Offline";
  if (playerCount) playerCount.textContent = String(onlinePlayers ?? 0);
  if (playerRatio) playerRatio.textContent = `${onlinePlayers ?? 0} / ${maxPlayers ?? "—"}`;
  if (versionText) versionText.textContent = version || "Version unavailable";
}

async function loadServerStatus() {
  const address = encodeURIComponent(SITE_CONFIG.serverAddress);
  const endpoint = `https://api.mcstatus.io/v2/status/java/${address}?query=false&timeout=5`;

  try {
    const response = await fetch(endpoint, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`Status request failed: ${response.status}`);

    const data = await response.json();
    setStatusState({
      online: Boolean(data.online),
      onlinePlayers: data.players?.online ?? 0,
      maxPlayers: data.players?.max ?? "—",
      version: data.version?.name_clean || "Java Edition"
    });
  } catch (error) {
    console.warn("Could not load Minecraft server status.", error);
    setStatusState({
      online: false,
      onlinePlayers: 0,
      maxPlayers: "—",
      version: "Status unavailable"
    });
  }
}

function setupMobileMenu() {
  const button = document.querySelector(".menu-button");
  const nav = document.querySelector(".site-nav");
  if (!button || !nav) return;

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

applySiteConfig();
$all("[data-copy-address]").forEach((button) => {
  button.addEventListener("click", copyServerAddress);
});
setupMobileMenu();
loadServerStatus();
window.setInterval(loadServerStatus, 60_000);
