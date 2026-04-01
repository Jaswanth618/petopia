// ---- Hero Slider ----
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector(".hero-slider");
  const slides = document.querySelectorAll(".hero-slide");
  let idx = 0;
  if (slider && slides.length) {
    setInterval(() => {
      idx++;
      slider.style.transition = "transform 0.8s ease-in-out";
      slider.style.transform = `translateX(-${idx * 100}%)`;
      if (idx === slides.length - 1) {
        setTimeout(() => {
          slider.style.transition = "none";
          slider.style.transform = "translateX(0)";
          idx = 0;
        }, 800);
      }
    }, 5000);
  }
});
