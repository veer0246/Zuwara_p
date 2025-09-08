
 document.addEventListener("DOMContentLoaded", () => {

  const carousels = document.querySelectorAll(".carousel-wrap");

  carousels.forEach((carousel) => {
    const list = carousel.querySelector(".logo-list, .restaurant-list");
    const leftBtn = carousel.querySelector(".nav-left");
    const rightBtn = carousel.querySelector(".nav-right");

  
    function scrollAmount() {
      const item = list.querySelector("li");
      if (!item) return 200;
      const style = window.getComputedStyle(item);
      const gap = parseInt(style.marginRight || 20);
      return item.offsetWidth + gap;
    }

    leftBtn.addEventListener("click", () => {
      list.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
    });


    rightBtn.addEventListener("click", () => {
      list.scrollBy({ left: scrollAmount(), behavior: "smooth" });
    });


    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        list.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        list.scrollBy({ left: scrollAmount(), behavior: "smooth" });
        e.preventDefault();
      }
    });
  });
});



