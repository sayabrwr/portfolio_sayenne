
function includeHTML() {
  var z, i, elmnt, file, xhttp;

  z = document.getElementsByTagName("*");

  for (i = 0; i < z.length; i++) {
    elmnt = z[i];
    file = elmnt.getAttribute("w3-include-html");

    if (file) {
      xhttp = new XMLHttpRequest();

      xhttp.onreadystatechange = function () {
        if (this.readyState == 4) {
          if (this.status == 200) {
            elmnt.innerHTML = this.responseText;
          }

          if (this.status == 404) {
            elmnt.innerHTML = "Page not found.";
          }

          elmnt.removeAttribute("w3-include-html");
          includeHTML();
        }
      };

      xhttp.open("GET", file, true);
      xhttp.send();
      return;
    }
  }

  // Run carousels after all included HTML has been inserted
  setupCarousels();
}


function setupCarousels() {
  document.querySelectorAll(".project-carousel").forEach(carousel => {
    const track = carousel.querySelector(".carousel-track");
    const carouselWindow = carousel.querySelector(".carousel-window");
    const images = Array.from(track.querySelectorAll("img"));
    const prev = carousel.querySelector(".prev");
    const next = carousel.querySelector(".next");

    let currentIndex = 0;

    function updateCarousel() {
      const slideWidth = carouselWindow.clientWidth;
      track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    next.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % images.length;
      updateCarousel();
    });

    prev.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateCarousel();
    });

    images.forEach(img => {
      img.addEventListener("load", updateCarousel);
    });

    window.addEventListener("resize", updateCarousel);
    updateCarousel();
  });
}
