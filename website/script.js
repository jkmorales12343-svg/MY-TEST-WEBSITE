// Welcome popup on page load
window.addEventListener("load", () => {
  alert("Welcome to InkEd Tattoo Studio!");
});

// Modal management
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");

function openImage(src) {
  modal.style.display = "flex";
  modalImg.src = src;
  modalImg.alt = "Tattoo design";
}

function closeImage() {
  modal.style.display = "none";
}

// Close modal when clicking outside the image
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeImage();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImage();
  }
});
