
// KAT.EXE — lightweight interactions
const loadingScreen = document.getElementById("loadingScreen");
const loadingStatus = document.getElementById("loadingStatus");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    if (loadingStatus) loadingStatus.textContent = "WELCOME TO KAT.EXE";
    if (loadingScreen) {
      loadingScreen.style.opacity = "0";
      window.setTimeout(() => loadingScreen.remove(), 560);
    }
  }, 650);
});

// Mobile navigation
const navToggle = document.getElementById("navToggle");
const topNavigation = document.getElementById("topNavigation");

if (navToggle && topNavigation) {
  navToggle.addEventListener("click", () => {
    const isOpen = topNavigation.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  topNavigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      topNavigation.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Reveal content as it enters the viewport
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("show"));
}
