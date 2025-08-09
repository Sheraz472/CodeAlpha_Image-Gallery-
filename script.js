
let currentIndex = 0;
const images = document.querySelectorAll('.gallery .image img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(img) {
  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
  currentIndex = Array.from(images).indexOf(img);
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function changeImage(n) {
  currentIndex += n;
  if (currentIndex >= images.length) currentIndex = 0;
  if (currentIndex < 0) currentIndex = images.length - 1;
  lightboxImg.src = images[currentIndex].src;
}

function filterImages(category) {
  const allImages = document.querySelectorAll('.gallery .image');
  allImages.forEach(img => {
    img.style.display =
      category === 'all' || img.classList.contains(category) ? 'block' : 'none';
  });
}
