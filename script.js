// 1. ADD YOUR PHOTOS & CAPTIONS HERE
// Replace the URLs with local paths like "images/photo1.jpg"
const photos = [
  {
    src: "images/photo1.jpg", // Local folder path
    caption: "Where your forever began..."
  },
  {
    src: "images/photo2.jpg",
    caption: "Every moment together is a celebration"
  },
  {
    src: "images/photo3.jpg",
    caption: "Here's to a lifetime of smiles and adventures!"
  }
];

let currentIndex = 0;
const slideImage = document.getElementById("slideImage");
const slideCaption = document.getElementById("slideCaption");
const dotsContainer = document.getElementById("dotsContainer");

// Initialize Dots
photos.forEach((_, idx) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (idx === 0) dot.classList.add("active");
  dot.onclick = () => goToSlide(idx);
  dotsContainer.appendChild(dot);
});

function updateSlide() {
  slideImage.style.opacity = 0;
  setTimeout(() => {
    slideImage.src = photos[currentIndex].src;
    slideCaption.textContent = photos[currentIndex].caption;
    slideImage.style.opacity = 1;
  }, 200);

  document.querySelectorAll(".dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentIndex);
  });
}

function changeSlide(step) {
  currentIndex = (currentIndex + step + photos.length) % photos.length;
  updateSlide();
}

function goToSlide(index) {
  currentIndex = index;
  updateSlide();
}

// Auto-advance slides every 4.5 seconds
setInterval(() => changeSlide(1), 4500);

// Load first slide immediately
slideImage.src = photos[0].src;
slideCaption.textContent = photos[0].caption;



// Floating background hearts
function createHeart(isBurst = false) {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = ["❤️", "💖", "💕", "✨"][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 16 + 14) + "px";
  heart.style.animationDuration = (isBurst ? Math.random() * 2 + 2 : Math.random() * 5 + 5) + "s";

  document.getElementById("heartsContainer").appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}

setInterval(() => createHeart(false), 600);

function burstHearts() {
  for (let i = 0; i < 25; i++) {
    setTimeout(() => createHeart(true), i * 60);
  }
}