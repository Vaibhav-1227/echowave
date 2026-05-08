document.querySelector(".button_name").addEventListener("click", () => {
  window.location.href = "about.html";
});
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => {
    window.location.href = "about.html";
  });
});
