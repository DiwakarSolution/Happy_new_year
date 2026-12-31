// Read the recipient and sender from the URL, e.g. ?to=Ram&from=Diwakar
const params = new URLSearchParams(window.location.search);
const recipientFromLink = params.get("to") || "";
const senderFromLink = params.get("from") || "DIWAKAR";

const wishes = [
  "May this year bring you fresh opportunities, peaceful moments, good health and beautiful surprises. Keep shining!",
  "New year, new dreams, new chances! May every step take you closer to the life you imagine.",
  "Wishing you 365 days of courage, kindness, laughter and success. Make every moment count!",
  "May your worries become lighter, your smile become brighter and your goals become reality. Happy New Year!",
];

const recipientPreview = document.getElementById("recipientPreview");
const senderPreview = document.getElementById("senderPreview");
const fromPill = document.getElementById("fromPill");
const senderInput = document.getElementById("senderName");
const nextFriendInput = document.getElementById("nextFriend");
const wishSelect = document.getElementById("wishSelect");
const wishPreview = document.getElementById("wishPreview");
const statusMessage = document.getElementById("statusMessage");

senderInput.value = senderFromLink;
recipientPreview.textContent = recipientFromLink || "Friend";

function currentSender() {
  return senderInput.value.trim() || "A Friend";
}
function updateGreeting() {
  senderPreview.textContent = `${currentSender()} ❤️`;
  fromPill.textContent = `FROM ${currentSender().toUpperCase()}`;
  wishPreview.textContent = wishes[Number(wishSelect.value)] || wishes[0];
}
function buildLink(toName, fromName) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("to", toName.trim());
  url.searchParams.set("from", fromName.trim() || "A Friend");
  return url.toString();
}
function greetingText() {
  const to = recipientFromLink || "Dear Friend";
  return `🎆 Happy New Year 2027, ${to}! 🎆\n\n${wishes[Number(wishSelect.value)]}\n\nWith love and best wishes,\n${currentSender()} ❤️`;
}
async function copyToClipboard(value, successText) {
  try {
    await navigator.clipboard.writeText(value);
    statusMessage.textContent = successText;
  } catch (error) {
    window.prompt("Copy this text:", value);
    statusMessage.textContent = "Select and copy the text above.";
  }
}
function celebrate() {
  if (typeof confetti !== "function") return;
  const colors = ["#ffd166", "#ff4d8d", "#7c5cff", "#53e0c2", "#ffffff"];
  confetti({
    particleCount: 140,
    spread: 100,
    startVelocity: 42,
    origin: { y: 0.55 },
    colors,
  });
  const end = Date.now() + 1100;
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.7 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

senderInput.addEventListener("input", updateGreeting);
wishSelect.addEventListener("change", updateGreeting);
document.getElementById("celebrateBtn").addEventListener("click", celebrate);
document
  .getElementById("copyGreeting")
  .addEventListener("click", () =>
    copyToClipboard(greetingText(), "Greeting copied!"),
  );
document.getElementById("copyLink").addEventListener("click", () => {
  const name = recipientFromLink || "Friend";
  copyToClipboard(
    buildLink(name, currentSender()),
    "Your personalized link copied!",
  );
});

document.getElementById("sendWish").addEventListener("click", async () => {
  const nextName = nextFriendInput.value.trim();
  if (!nextName) {
    statusMessage.textContent = "Please enter your friend’s name first.";
    nextFriendInput.focus();
    return;
  }
  // The person receiving this greeting becomes the sender of the next greeting.
  const nextSender = recipientFromLink || currentSender();
  const link = buildLink(nextName, nextSender);
  const shareText = `${nextSender} has sent you a New Year 2027 surprise! 🎉`;
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Happy New Year 2027!",
        text: shareText,
        url: link,
      });
      statusMessage.textContent = "Share sheet opened. Send it to your friend!";
    } catch (error) {
      if (error.name !== "AbortError")
        await copyToClipboard(link, "Share was unavailable. Link copied!");
    }
  } else {
    await copyToClipboard(
      link,
      "Greeting link copied! Paste it into WhatsApp or any chat.",
    );
  }
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  document.getElementById("themeToggle").textContent = isLight
    ? "☾ Dark mode"
    : "☀ Light mode";
});

updateGreeting();
window.addEventListener("load", () => setTimeout(celebrate, 350));
