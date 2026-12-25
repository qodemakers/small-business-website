document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("open");
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("formMsg").textContent =
    "Thanks! This is a demo form, so nothing was sent.";
  event.target.reset();
});
