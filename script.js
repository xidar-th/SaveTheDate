// Replace the values below with the final invitation details. Keep each value in quotes.
const invitation = {
  bride: "Nanda",
  groom: "Goutham",
  engagementDate: "2027-01-16",
  engagementStart: "11:00",
  engagementEnd: "11:30",
  engagementVenue: "Tiara by MPS, Mavoor Road, Calicut",
  celebrationDate: "2027-05-19",
  celebrationStart: "16:00",
  celebrationEnd: "21:00",
  celebrationVenue: "Zaitoon Calicut, first floor, near Gokulam Galleria, Puthiyara",
  weddingDate: "2027-05-21",
  weddingStart: "09:30",
  weddingEnd: "10:00",
  weddingVenue:
    "Lavandis Convention Centre, Mokavoor Road, Eranhikkal, Kozhikode 673303",
  contactName: "Prabhu Cherukate",
  contactPhone: "+91 9480707074",
  secondContactName: "Preetha Prabhu",
  secondContactPhone: "+91 9495033262",
};

// Add the shared Google Drive folder link when guest sharing is ready.
const guestMemoriesUrl = "";

// Paste the published Google Forms responder link here.
const songRequestUrl = "https://docs.google.com/forms/d/e/1FAIpQLSd_dWXJgXvsbQbEur_dNOvynY-PYcNkootF678CrSg4BFa4FA/viewform?usp=header";
if (songRequestUrl.startsWith("https://")) {
  const songRequest = document.getElementById("song-request");
  songRequest.querySelector("a").href = songRequestUrl;
  songRequest.hidden = false;
}

const venueMapQueries = {
  engagement: invitation.engagementVenue,
  celebration: invitation.celebrationVenue.replace(", first floor", ""),
  wedding: invitation.weddingVenue,
};
document.querySelectorAll("[data-map]").forEach((link) => {
  const venue = venueMapQueries[link.dataset.map];
  if (venue)
    link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
});

const memoryButton = document.getElementById("share-memories-button");
const memoryStatus = document.getElementById("memory-status");
let memoryDestination = null;
try {
  const url = new URL(guestMemoriesUrl);
  if (url.protocol === "https:") memoryDestination = url.href;
} catch {
  // Leave sharing in its coming-soon state until a complete link is supplied.
}
if (memoryDestination) {
  memoryButton.removeAttribute("aria-disabled");
  memoryStatus.textContent =
    "Share your photos and videos in our shared album.";
}
memoryButton.addEventListener("click", () => {
  if (memoryDestination) {
    window.open(memoryDestination, "_blank", "noopener,noreferrer");
  } else {
    memoryStatus.textContent =
      "Our shared album is coming after the celebrations. Please come back to add your favourite photos and videos.";
  }
});

for (const [field, value] of Object.entries(invitation)) {
  document.querySelectorAll(`[data-field="${field}"]`).forEach((element) => {
    element.textContent = value;
    if (element.matches("a.contact-phone")) {
      element.href = `tel:${value.replace(/[^+0-9]/g, "")}`;
    }
  });
}

const audio = document.getElementById("ambience");
const soundToggle = document.getElementById("sound-toggle");
audio.volume = 0.45;
let soundWasPaused = false;
const updateSoundToggle = () => {
  const playing = !audio.paused;
  soundToggle.setAttribute("aria-pressed", String(playing));
  soundToggle.setAttribute(
    "aria-label",
    playing ? "Pause music" : "Play music",
  );
  soundToggle.querySelector(".sound-label").textContent = playing
    ? "Pause music"
    : "Play music";
  soundToggle.classList.toggle("needs-play", !playing);
};
const startMusic = () => {
  if (soundWasPaused || !audio.paused) return;
  audio.play().then(updateSoundToggle).catch(updateSoundToggle);
};
soundToggle.addEventListener("click", () => {
  if (audio.paused) {
    soundWasPaused = false;
    startMusic();
  } else {
    soundWasPaused = true;
    audio.pause();
    updateSoundToggle();
  }
});
audio.addEventListener("play", updateSoundToggle);
audio.addEventListener("pause", updateSoundToggle);
audio.load();
startMusic();
document.addEventListener(
  "pointerdown",
  (event) => {
    if (!soundToggle.contains(event.target)) startMusic();
  },
  { once: true },
);
document.addEventListener(
  "keydown",
  (event) => {
    if (!soundToggle.contains(event.target)) startMusic();
  },
  { once: true },
);
updateSoundToggle();

const words = [
  "LOVE",
  "LAUGHTER",
  "TOGETHERNESS",
  "JOY",
  "BLESSINGS",
  "HOPE",
  "HARMONY",
  "FAMILY",
  "FRIENDSHIP",
  "GRATITUDE",
  "PROMISE",
  "DEVOTION",
  "TRUST",
  "CHERISH",
  "CELEBRATE",
  "RADIANCE",
  "WARMTH",
  "KINDNESS",
  "SERENITY",
  "DELIGHT",
  "FOREVER",
  "DREAMS",
  "MEMORIES",
  "UNITY",
  "HAPPINESS",
  "TRADITION",
  "WONDER",
  "GRACE",
  "AFFECTION",
  "BEGINNINGS",
];
const marqueeTrack = document.getElementById("marquee-track");
const phrase = `${words.join(" · ")} · `;
for (let copy = 0; copy < 2; copy++) {
  const span = document.createElement("span");
  span.textContent = phrase;
  marqueeTrack.append(span);
}

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
if (!reducedMotion) {
  for (const [selector, count] of [
    [".hero", 8],
    [".engagement-section", 9],
  ]) {
    const host = document.querySelector(selector);
    const layer = document.createElement("div");
    layer.className = "petal-layer";
    layer.setAttribute("aria-hidden", "true");
    for (let index = 0; index < count; index++) {
      const petal = document.createElement("span");
      petal.className = "floating-petal";
      petal.style.setProperty("--x", `${(index * 29 + 11) % 94}%`);
      petal.style.setProperty("--delay", `${-index * 2.3}s`);
      petal.style.setProperty("--duration", `${12 + (index % 5) * 2}s`);
      layer.append(petal);
    }
    host.append(layer);
  }

  if ("IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".intro h2, .intro-copy, .occasion-path, .engagement-heading, .event-details, .portrait-heading, .portrait-card, .invitation-card, .rsvp-section h2, .rsvp-contact",
    );
    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -25px 0px" },
    );
    revealTargets.forEach((target) => observer.observe(target));
  }
}

const calendarEvents = [
  ["engagement", "Engagement"],
  ["celebration", "Haldi & Sangeet"],
  ["wedding", "Wedding"],
];
const todayInCalicut = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
}).format(new Date());
const countdown = document.querySelector(".occasion-countdown");
for (const [key, name] of calendarEvents) {
  const date = new Date(invitation[key + "Date"] + "T00:00:00Z");
  if (Number.isNaN(date.getTime())) continue;
  const day = date.getUTCDate();
  const ordinal = new Intl.PluralRules("en", { type: "ordinal" }).select(day);
  const suffix = { one: "st", two: "nd", few: "rd", other: "th" }[ordinal];
  const datePart = (options) => date.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
  const dateLabel = `${datePart({ weekday: "long" })}, ${day}${suffix} ${datePart({ month: "short", year: "numeric" })}`;
  const startTime = invitation[key + "Start"];
  const endTime = invitation[key + "End"];
  const formatClock = (clock) => {
    const [hours, minutes] = clock.split(":");
    return `${Number(hours) % 12 || 12}:${minutes} ${Number(hours) < 12 ? "AM" : "PM"}`;
  };
  const endLabel = formatClock(endTime);
  let startLabel = formatClock(startTime);
  if (startLabel.slice(-2) === endLabel.slice(-2)) startLabel = startLabel.slice(0, -3);
  document.querySelectorAll(`[data-field="${key}Date"]`).forEach(el => el.textContent = dateLabel);
  document.querySelectorAll(`[data-field="${key}Time"]`).forEach(el => el.textContent = startLabel + "–" + endLabel);
  const calendarStamp = (clock) => invitation[key + "Date"].replaceAll("-", "") + "T" + clock.replace(":", "") + "00";
  const days = (date.getTime() - Date.parse(todayInCalicut + "T00:00:00Z")) / 86400000;
  if (countdown.hidden && days >= 0) {
    countdown.textContent = days === 0
      ? name + " is today!"
      : days + (days === 1 ? " day" : " days") + " until the " + name.toLowerCase();
    countdown.hidden = false;
  }
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Goutham & Nanda — " + name,
    dates: calendarStamp(startTime) + "/" + calendarStamp(endTime),
    ctz: "Asia/Kolkata",
    location: invitation[key + "Venue"],
  });
  const link = document.querySelector(`[data-calendar="${key}"]`);
  link.href = "https://calendar.google.com/calendar/render?" + params;
}
