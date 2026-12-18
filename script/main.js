const poster = document.querySelector(".poster");

poster.addEventListener("pointermove", (event) => {
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;
  poster.style.setProperty("--mx", x);
  poster.style.setProperty("--my", y);
});

poster.addEventListener("pointerleave", () => {
  poster.style.setProperty("--mx", 0);
  poster.style.setProperty("--my", 0);
});
