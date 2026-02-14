const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noText = document.getElementById("noText");
const overlay = document.getElementById("celebrationOverlay");
const hearts = document.getElementById("hearts");

/* ===== EMAILJS: lazy-load, init, and sender ===== */
function loadEmailJS() {
  return new Promise((resolve, reject) => {
    if (window.emailjs && typeof window.emailjs.send === "function") {
      resolve(window.emailjs);
      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.async = true;
    script.onload = () => {
      try {
        emailjs.init("W4J9p-k3mXaoWLjnV");
        resolve(window.emailjs);
      } catch (err) {
        console.error("EmailJS init error:", err);
        reject(err);
      }
    };
    script.onerror = (err) => {
      console.error("Failed to load EmailJS script:", err);
      reject(err);
    };

    // Append before closing </body>
    (document.body || document.documentElement).appendChild(script);
  });
}

function sendResponse(answer) {
  // Non-blocking: try to load EmailJS then send the template
  loadEmailJS()
    .then(() => {
      const serviceID = "service_b6ukq1x";
      const templateID = "template_rf3tnmb ";
      const templateParams = {
        response: answer,
        time: new Date().toLocaleString(),
      };

      // Send the email (promise handled but not awaited to avoid blocking UI)
      emailjs
        .send(serviceID, templateID, templateParams)
        .then((res) =>
          console.log("EmailJS send success", res.status, res.text),
        )
        .catch((err) => console.error("EmailJS send error", err));
    })
    .catch((err) => {
      console.error("EmailJS unavailable, email not sent:", err);
    });
}

/* ===== YES CLICK ===== */
if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    // send YES response (non-blocking)
    try {
      sendResponse("YES ❤️ She accepted!");
    } catch (e) {
      console.error(e);
    }
    // show overlay text
    overlay.style.display = "flex";

    startConfetti();
    createHearts();

    // redirect AFTER 7 seconds
    setTimeout(() => {
      window.location.href = "celebrate.html";
    }, 7000);
  });
}

/* ===== NO BUTTON DODGE ===== */
if (noBtn) {
  noBtn.addEventListener("click", () => {
    // send NO response (non-blocking)
    try {
      sendResponse("NO 😢 She pressed no");
    } catch (e) {
      console.error(e);
    }
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 150 - 75;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    noText.style.opacity = 1;
    setTimeout(() => (noText.style.opacity = 0), 1200);
  });
}

/* ===== CONFETTI ===== */
function startConfetti() {
  const duration = 6000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({ particleCount: 6, spread: 70, origin: { x: 0 } });
    confetti({ particleCount: 6, spread: 70, origin: { x: 1 } });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

/* ===== FLOATING HEARTS ===== */
function createHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";

    hearts.appendChild(heart);
  }
}

/* ===== CONTINUOUS FLOATING HEARTS FOR CELEBRATE PAGE ===== */
function continuousFloatingHearts() {
  const heartsContainer = document.getElementById("hearts");

  if (!heartsContainer) return;

  // Create a new heart every 300ms
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 5 + Math.random() * 3 + "s";

    heartsContainer.appendChild(heart);

    // Remove heart from DOM after animation completes to prevent memory leak
    setTimeout(() => {
      heart.remove();
    }, 8000);
  }, 300);
}

// Start continuous hearts when celebrate.html page loads
document.addEventListener("DOMContentLoaded", () => {
  if (document.body.classList.contains("celebrateBody")) {
    continuousFloatingHearts();
    typeParagraphs();
  }
});

/* ===== TYPING ANIMATION FOR CELEBRATE PAGE ===== */
async function typeParagraphs() {
  const typingElement = document.getElementById("typingText");
  if (!typingElement) return;

  const firstPhrase = "Thank you";
  const fullText = `  Nmesoma'm…

Thank you so much for saying yes. You have just made me the happiest boy on earth. My heart is so full right now, I don't even have the right words.

Loving you feels like the most natural and beautiful thing in the world. Your smile brightens my days, your voice comforts my nights, and every moment I spend with you feels like a blessing I never want to lose.

This isn't just Valentine's… it's the day you reminded me how lucky I am to have someone as kind, soft, strong, and amazing as you. I promise to protect your heart, make you laugh, and love you more every single day.

Thank you for choosing me. Thank you for being mine. Thank you for being my forever person. I love you momma, i really do.`;

  const charSpeed = 100; // 0.5 seconds per character

  // Type the first phrase
  for (let i = 0; i < firstPhrase.length; i++) {
    typingElement.textContent += firstPhrase[i];
    await new Promise((res) => setTimeout(res, charSpeed));
  }

  // Wait 4 seconds
  await new Promise((res) => setTimeout(res, 4000));

  // Type the rest of the text
  for (let i = 0; i < fullText.length; i++) {
    typingElement.textContent += fullText[i];
    await new Promise((res) => setTimeout(res, charSpeed));
  }
}
