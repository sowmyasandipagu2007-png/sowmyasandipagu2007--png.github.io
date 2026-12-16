const openButton = document.getElementById("openSurprise");
const music = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const wishButton = document.getElementById("wishButton");
const finalWish = document.getElementById("finalWish");

openButton.addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
  showerHearts();
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pause our song";
    } catch {
      musicLabel.textContent = "Add your-song.mp3";
      alert("Add your favourite MP3 as music/your-song.mp3, then try again.");
    }
  } else {
    music.pause();
    musicToggle.classList.remove("playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play our song";
  }
});

wishButton.addEventListener("click", () => {
  finalWish.textContent = "Close your eyes, make a wish… the world is yours, Bestie! 💗";
  showerHearts();
});

function showerHearts() {
  const symbols = ["♥", "♡", "✧", "✿"];
  for (let i = 0; i < 24; i++) {
    const item = document.createElement("span");
    item.className = "sparkle";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = Math.random() * 100 + "vw";
    item.style.bottom = "-30px";
    item.style.fontSize = (14 + Math.random() * 20) + "px";
    item.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 6200);
  }
}

// Photo preview lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = card.querySelector("figcaption").textContent;
    lightbox.classList.add("open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImage.src = "";
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// A few gentle decorative sparkles appear now and then.
setInterval(() => {
  if (document.visibilityState === "visible") {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = "✧";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.bottom = "-20px";
    sparkle.style.fontSize = "16px";
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 5100);
  }
}, 1800);
