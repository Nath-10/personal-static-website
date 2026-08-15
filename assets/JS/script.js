document.addEventListener("DOMContentLoaded", () => {
  /* ==============================
     Form Validation & Feedback
  ============================== */
  const form = document.querySelector(".feedback-form");
  const inputs = Array.from(form.querySelectorAll("input, textarea"));

  // Floating thanks message
  const floatingThanks = document.createElement("div");
  floatingThanks.className = "floating-thanks";
  floatingThanks.textContent = "Noted. I’m still untouchable.";
  document.body.appendChild(floatingThanks);

  const showError = (input, message) => {
    const error = document.createElement("div");
    error.className = "error-message";
    Object.assign(error.style, {
      color: "#ff4d4d",
      fontSize: "0.9rem",
      marginTop: "4px",
    });
    error.textContent = message;
    input.parentElement.appendChild(error);
    input.classList.add("invalid");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.querySelectorAll(".error-message").forEach((el) => el.remove());

    let hasError = false;

    inputs.forEach((input) => {
      input.classList.remove("valid", "invalid");

      if (!input.value.trim()) {
        showError(
          input,
          `${
            input.name.charAt(0).toUpperCase() + input.name.slice(1)
          } is required!`
        );
        hasError = true;
      } else if (input.type === "email") {
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(input.value.trim())) {
          showError(input, "Please enter a valid email!");
          hasError = true;
        } else {
          input.classList.add("valid");
        }
      } else {
        input.classList.add("valid");
      }
    });

    if (!hasError) {
      const btn = form.querySelector(".feedback-btn");
      btn.textContent = "Sending...";
      btn.style.backgroundColor = "#a8602b";
      btn.style.transform = "translateY(2px)";

      setTimeout(() => {
        floatingThanks.classList.add("show");
        setTimeout(() => floatingThanks.classList.remove("show"), 2000);

        btn.textContent = "Submit";
        btn.style.backgroundColor = "#c77c41";
        btn.style.transform = "translateY(0)";
        form.reset();
        inputs.forEach((input) => input.classList.remove("valid", "invalid"));
      }, 800);
    } else {
      form.classList.add("shake");
      setTimeout(() => form.classList.remove("shake"), 300);
    }
  });

  // Remove error styles while typing
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      input.classList.remove("valid", "invalid");
      const error = input.parentElement.querySelector(".error-message");
      if (error) error.remove();
    });
  });

  /* ==============================
     Carousel Infinite Scroll
  ============================== */
  const track = document.querySelector(".carousel-track");
  const cards = Array.from(document.querySelectorAll(".card"));
  let position = 0;
  let isPaused = false;
  const SPEED = 1;

  // Clone cards for seamless scrolling
  cards.forEach((card) => track.appendChild(card.cloneNode(true)));

  const animate = () => {
    if (!isPaused) {
      position -= SPEED;
      if (position <= -track.scrollWidth / 2) position = 0;
      track.style.transform = `translateX(${position}px)`;
    }
    requestAnimationFrame(animate);
  };
  animate();

  // Play/Pause button
  const btn = document.querySelector(".modern-btn");
  const icon = btn.querySelector("i");
  btn.addEventListener("click", () => {
    isPaused = !isPaused;
    icon.className = isPaused ? "fas fa-play" : "fas fa-pause";
  });
});
