"use strict";
const projects = [
  {
    name: "ExpensePlus",
    category: "Personal Finance · Expense Management",
    image: "expenseplus.png",
    description:
      "A personal finance dashboard for tracking expenses, managing monthly budgets, monitoring spending trends, and building better financial habits with no-spend streaks.",
    repo: "ExpensePlus-Tracker",
    live: "https://expenseplus.vercel.app/dashboard",
  },
  {
    name: "The Patron Index",
    category: "Business Analytics · Customer Management",
    image: "patron-index.png",
    description:
      "A customer analytics workspace for tracking customer activity, revenue, and purchase behaviour, with customer segmentation, data imports, and business insights.",
    repo: "The-Patron-Index",
    live: "https://thepatronindex.vercel.app/dashboard",
  },
  {
    name: "To Do List",
    category: "Productivity · Web app",
    image: "to_do_list.png",
    description:
      "A task management app that lets users add, complete, and delete tasks while keeping things organized.",
    repo: "Project-To_do_list",
  },
];
const github = (p) => `https://github.com/forakshatkumar/${p.repo}`;
const live = (p) => p.live || `https://forakshatkumar.github.io/${p.repo}/`;
const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
let lastTrigger;
projects.forEach((p) => {
  const card = document.createElement("article");
  card.className = "project";
  card.innerHTML = `<div class="project-art"><h3>${p.name}</h3><p>${p.category}</p><img src="assets/${p.image}" alt="${p.name} interface" loading="lazy"></div><div class="project-body"><p>${p.description}</p><div class="project-links"><button type="button">View project ↗</button><a href="${github(p)}">GitHub ↗</a><a href="${live(p)}">Live demo ↗</a></div></div>`;
  card.querySelector("button").addEventListener("click", (e) => {
    lastTrigger = e.currentTarget;
    document.querySelector("#dialog-title").textContent = p.name;
    document.querySelector("#dialog-description").textContent = p.description;
    const img = document.querySelector("#dialog-image");
    img.src = `assets/${p.image}`;
    img.alt = `${p.name} interface`;
    document.querySelector("#dialog-github").href = github(p);
    document.querySelector("#dialog-live").href = live(p);
    dialog.showModal();
  });
  grid.append(card);
});
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
dialog.addEventListener("close", () => lastTrigger?.focus());
const menu = document.querySelector("#menu"),
  links = document.querySelector("#navlinks");
function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.textContent = open ? "×" : "☰";
}
menu.addEventListener("click", () =>
  setMenu(menu.getAttribute("aria-expanded") !== "true"),
);
links
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav")) setMenu(false);
});
matchMedia("(max-width:680px)").addEventListener("change", () =>
  setMenu(false),
);
const navLinks = [...links.querySelectorAll("a")];
function highlight() {
  let active = null;
  for (const a of navLinks) {
    const section = document.querySelector(a.hash);
    if (section.getBoundingClientRect().top <= 145) active = a;
  }
  navLinks.forEach((a) => {
    a.classList.toggle("active", a === active);
    if (a === active) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlight, { passive: true });
highlight();
document.querySelector("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const name = data.get("name").trim(),
    email = data.get("email").trim(),
    message = data.get("message").trim();
  const status = document.querySelector("#form-status");
  if (!name || !message) {
    status.textContent = "Please enter a name and message.";
    return;
  }
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  );
  status.textContent =
    "Your email draft can be sent from your email app. If it did not open, use the email link above.";
  window.location.href = `mailto:forakshatkumar@gmail.com?subject=${subject}&body=${body}`;
});
document.querySelector("#year").textContent = new Date().getFullYear();
