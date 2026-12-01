class VgaSlideshow extends HTMLElement {
  connectedCallback() {
    const slides = [...this.querySelectorAll("figure")];
    const controls = this.querySelector(".vga-slideshow-controls");
    const [previous, next] = controls.querySelectorAll("button");
    const status = controls.querySelector("[role=status]");
    let active = 0;

    function showSlide(index) {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, position) => {
        slide.hidden = position !== active;
      });
      const title = slides[active].querySelector("figcaption strong").textContent;
      status.textContent = `${active + 1} / ${slides.length}, ${title}`;
    }

    previous.addEventListener("click", () => showSlide(active - 1));
    next.addEventListener("click", () => showSlide(active + 1));
    controls.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(active + (event.key === "ArrowRight" ? 1 : -1));
      }
    });

    showSlide(0);
    controls.hidden = false;
  }
}

customElements.define("vga-slideshow", VgaSlideshow);
