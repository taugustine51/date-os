// No year or timezone is needed for this keepsake.
const plan = { month: "December", day: 5, place: "Santa Monica" };

const date = `${plan.month} ${plan.day}`;
document.querySelector("#month").textContent = plan.month.slice(0, 3).toUpperCase();
document.querySelector("#day").textContent = plan.day;
document.querySelector("#location").textContent = plan.place;
document.querySelector("#plan-date").textContent = date;
for (const text of document.querySelectorAll(".details")) {
  text.textContent = `${date} · ${plan.place}`;
}

const clock = document.querySelector("#clock");
function updateClock() {
  const now = new Date();
  const today = now.toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric",
  });
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  clock.dateTime = now.toISOString();
  clock.dataset.time = time;
  clock.setAttribute("aria-label", `Local time: ${today}, ${time}`);
  clock.textContent = `${today}   ${time}`;
}
updateClock();
setInterval(updateClock, 1000 * 15);

const frame = document.querySelector(".window");
const title = document.querySelector("#window-title");
const shortcut = document.querySelector(".shortcut");
const zoomButton = frame.querySelector('[data-action="zoom"]');
const zoomMenu = document.querySelector('.menu [data-action="zoom"]');
const restoreMenu = document.querySelector('[data-action="restore"]');
const wallpaper = document.querySelector(".wallpaper");
const widget = document.querySelector("#hug-widget");
const widgetMenu = document.querySelector('[data-action="widget"]');
const hugCount = document.querySelector("#hug-count");
const statusMessage = document.querySelector("#desktop-status");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const menus = document.querySelectorAll("details");
const apps = document.querySelectorAll(".dock button");
const pageTitles = {
  letter: "A little invitation",
  invite: "A little invitation",
  yes: "A little invitation",
  plan: "Calendar",
  photo: "Photo",
  about: "About DateOS",
};

// The calendar and photo can open without changing the letter's progress.
let letterPage = "letter";
let currentView = "letter";
let hugs = 0;

function show(view) {
  if (view === "mail") view = letterPage;
  if (["letter", "invite", "yes"].includes(view)) letterPage = view;
  currentView = view;
  restoreMenu.hidden = true;
  document.querySelector(".minimized")?.classList.remove("minimized");

  const page = document.getElementById(view);
  for (const section of frame.querySelectorAll("section")) {
    section.hidden = section !== page;
  }
  for (const app of apps) {
    const current = view === letterPage ? "mail" : view;
    if (app.dataset.view === current) app.setAttribute("aria-current", "true");
    else app.removeAttribute("aria-current");
  }

  title.textContent = pageTitles[view];
  shortcut.hidden = true;
  frame.hidden = false;
  page.querySelector("h2").focus({ preventScroll: true });
  frame.scrollIntoView({ block: "nearest" });
}

function setZoom(large) {
  frame.classList.toggle("large", large);
  zoomButton.setAttribute("aria-pressed", String(large));
  zoomButton.title = large ? "Return to original size" : "Zoom window";
  zoomButton.querySelector("span").textContent = large ? "↙" : "+";
  zoomMenu.textContent = zoomButton.title;
}

function closeWindow() {
  frame.hidden = true;
  shortcut.hidden = false;
  restoreMenu.hidden = true;
  document.querySelector(".minimized")?.classList.remove("minimized");
  for (const app of apps) app.removeAttribute("aria-current");
  setZoom(false);
  shortcut.focus();
}

// A hug never changes the letter or leaves this tab.
function giveHug() {
  hugs += 1;
  hugCount.textContent = hugs === 1 ? "1 hug" : `${hugs} hugs`;
  widget.querySelector(".widget-caption").dataset.count = hugs > 99 ? "99+" : hugs;
  statusMessage.textContent = hugCount.textContent;
  if (reducedMotion.matches) return;

  const pair = widget.querySelector(".widget-art");
  for (const animation of pair.getAnimations()) animation.cancel();
  pair.animate([
    { scale: 1 }, { scale: .9, offset: .2 }, { scale: 1.12, offset: .55 }, { scale: 1 },
  ], { duration: 440, easing: "ease-out" });

  for (const x of [-44, 0, 44]) {
    const heart = widget.querySelector(".widget-caption img").cloneNode();
    heart.className = "hug-heart";
    widget.append(heart);
    const flight = heart.animate([
      { opacity: 0, transform: "scale(.5)" },
      { opacity: 1, offset: .25 },
      { opacity: 0, transform: `translate(${x}px, ${x ? -74 : -100}px) rotate(${x / 2}deg)` },
    ], { duration: 850, easing: "ease-out" });
    flight.onfinish = () => heart.remove();
  }
}

const actions = {
  close: closeWindow,
  minimize() {
    const launcher = document.querySelector(".dock [aria-current]") || document.querySelector(".brand");
    frame.hidden = true;
    shortcut.hidden = true;
    restoreMenu.hidden = false;
    launcher.classList.add("minimized");
    launcher.focus();
    statusMessage.textContent = `${pageTitles[currentView]} minimized. Activate the focused button to restore.`;
  },
  restore() {
    show(currentView);
  },
  restart() {
    setZoom(false);
    show("letter");
  },
  zoom() {
    if (frame.hidden) show(restoreMenu.hidden ? "mail" : currentView);
    setZoom(!frame.classList.contains("large"));
    frame.scrollIntoView({ block: "nearest" });
  },
  hug: giveHug,
  widget() {
    widget.hidden = !widget.hidden;
    widgetMenu.textContent = widget.hidden ? "Show hug widget" : "Hide hug widget";
  },
  wallpaper() {
    wallpaper.hidden = !wallpaper.hidden;
  },
};

frame.querySelector(".titlebar").addEventListener("dblclick", (event) => {
  if (!event.target.closest("button")) actions.zoom();
});

document.addEventListener("click", (event) => {
  for (const menu of menus) {
    const summary = menu.querySelector("summary");
    if (!menu.open || event.target.closest("summary") === summary) continue;
    if (menu.contains(event.target)) summary.focus();
    menu.open = false;
  }
  const button = event.target.closest("button");
  if (!button) return;
  const { view, action } = button.dataset;
  if (view) show(view);
  if (action) actions[action]();
});

document.addEventListener("focusin", (event) => {
  for (const menu of menus) {
    if (!menu.contains(event.target)) menu.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openMenu = document.querySelector("details[open]");
  if (openMenu) {
    openMenu.open = false;
    openMenu.querySelector("summary").focus();
  } else if (!frame.hidden) {
    closeWindow();
  }
});
