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
const wallpaper = document.querySelector(".wallpaper");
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

function show(view) {
  if (view === "mail") view = letterPage;
  if (["letter", "invite", "yes"].includes(view)) letterPage = view;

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
}

function closeWindow() {
  frame.hidden = true;
  shortcut.hidden = false;
  for (const app of apps) app.removeAttribute("aria-current");
  setZoom(false);
  shortcut.focus();
}

const actions = {
  close: closeWindow,
  minimize() {
    frame.hidden = true;
    shortcut.hidden = true;
    (document.querySelector(".dock [aria-current]") || apps[0]).focus();
  },
  restart() {
    setZoom(false);
    show("letter");
  },
  zoom() {
    if (frame.hidden) show("mail");
    setZoom(!frame.classList.contains("large"));
  },
  wallpaper() {
    wallpaper.hidden = !wallpaper.hidden;
  },
};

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
