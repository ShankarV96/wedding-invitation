// Replace this with your wedding date and time.
// Use the local time zone where the ceremony will take place.
// Format: YYYY-MM-DDTHH:MM:SS+05:30 for India.
const weddingDate = new Date("2027-03-08T06:00:00+05:30");

const envelopeScreen = document.getElementById("envelopeScreen");
const invitation = document.getElementById("invitation");
const openButton = document.getElementById("openInvitation");
const backButton = document.getElementById("backToEnvelope");

openButton.addEventListener("click", () => {
  openButton.setAttribute("aria-expanded", "true");
  envelopeScreen.classList.add("opening");

  window.setTimeout(() => {
    envelopeScreen.classList.add("fade-out");
    window.setTimeout(() => {
      envelopeScreen.hidden = true;
      invitation.hidden = false;
      invitation.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 450);
  }, 850);
});

backButton.addEventListener("click", () => {
  invitation.hidden = true;
  envelopeScreen.hidden = false;
  envelopeScreen.classList.remove("opening", "fade-out");
  openButton.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateCountdown() {
  const difference = weddingDate.getTime() - Date.now();

  if (Number.isNaN(weddingDate.getTime())) {
    document.getElementById("countdown").textContent = "Please set a valid wedding date in js/script.js.";
    return;
  }

  if (difference <= 0) {
    document.getElementById("countdown").textContent = "The celebration has begun!";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
