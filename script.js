const images = document.querySelectorAll("img");
const videoButtons = document.querySelectorAll("[data-video]");
const printButton = document.querySelector(".print-button");
const modal = document.getElementById("videoModal");
const modalFrame = modal.querySelector("iframe");
const closeButton = modal.querySelector(".modal-close");

images.forEach((image) => {
  function markLoaded() {
    image.classList.add("is-loaded");
  }

  function markMissing() {
    image.classList.remove("is-loaded");
    image.hidden = true;
  }

  image.addEventListener("load", markLoaded);
  image.addEventListener("error", () => {
    const fallback = image.dataset.fallback;
    if (fallback && !image.dataset.triedFallback) {
      image.dataset.triedFallback = "true";
      image.src = fallback;
      return;
    }

    const localFallback = image.dataset.localFallback;
    if (localFallback && !image.dataset.triedLocalFallback) {
      image.dataset.triedLocalFallback = "true";
      image.src = localFallback;
      return;
    }

    if (image.src.includes("img.youtube.com") && image.src.includes("maxresdefault")) {
      image.src = image.src.replace("maxresdefault", "hqdefault");
      return;
    }

    markMissing();
  });

  if (image.complete && image.naturalWidth > 0) {
    markLoaded();
  } else if (image.complete && image.naturalWidth === 0) {
    markMissing();
  }
});

printButton?.addEventListener("click", () => {
  window.print();
});

function openVideo(videoId, title) {
  modalFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  modalFrame.title = title || "YouTube video player";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeButton.focus();
}

function closeVideo() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  modalFrame.removeAttribute("src");
}

videoButtons.forEach((button) => {
  button.addEventListener("click", () => openVideo(button.dataset.video, button.dataset.title));
});

closeButton.addEventListener("click", closeVideo);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeVideo();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeVideo();
  }
});
