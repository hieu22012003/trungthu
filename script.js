const releaseBtn = document.getElementById("releaseBtn");
const stopBtn = document.getElementById("stopBtn");
const lanternsContainer = document.getElementById("lanternsContainer");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const popupImg = document.getElementById("popupImg");
const overlay = document.getElementById("overlay");
const bgMusic = document.getElementById("bgMusic");
const starsContainer = document.getElementById("stars");


let isReleasing = false;
let releaseInterval = null;
let musicStarted = false;

// Danh sách lời chúc + ảnh
const wishes = [
  { text: "Đây là món quà trung thu anh dành cho Bống 🌸", img: "./style/img/wish1.jpg" },
  { text: "Chúc Bống luôn cười tươi như ánh trăng 🌕", img: "./style/img/wish2.jpg" },
  { text: "Mong mọi điều tốt đẹp sẽ đến với Bống 💫", img: "./style/img/wish3.jpg" },
  { text: "Hi vọng món quà anh tặng Bống sẽ khiến Bống vui 💖", img: "./style/img/wish4.jpg" },
  { text: "Thả đèn, thả ước mơ lên trời cao 🌠", img: "./style/img/wish5.jpg" },
];

// Tạo một lồng đèn
function createLantern() {
  const lantern = document.createElement("img");
  lantern.src = "./style/img/lantern.png";
  lantern.classList.add("lantern");
  lantern.style.left = Math.random() * 100 + "vw";
  lantern.style.animationDuration = (10 + Math.random() * 5) + "s";
  lanternsContainer.appendChild(lantern);

  // Khi click vào lồng đèn → hiện lời chúc ngẫu nhiên
  lantern.addEventListener("click", () => {
    const wish = wishes[Math.floor(Math.random() * wishes.length)];
    popupText.textContent = wish.text;
    popupImg.src = wish.img;
    popup.style.display = "block";
    overlay.style.display = "block";
  });

  // Xóa sau khi bay xong
  setTimeout(() => lantern.remove(), 15000);
}

// Bắt đầu thả liên tục
function startReleasing() {
  if (isReleasing) return;
  isReleasing = true;

  if (!musicStarted) {
    bgMusic.play();
    musicStarted = true;
  }

  releaseBtn.style.display = "none";
  stopBtn.style.display = "inline-block";

  releaseInterval = setInterval(() => {
    createLantern();
  }, 800);
}

// Dừng thả
function stopReleasing() {
  isReleasing = false;
  clearInterval(releaseInterval);

  popupText.textContent = "Đèn đã ngừng thả 🌙";
  popupImg.src = "./style/img/moon.png";
  popup.style.display = "block";
  overlay.style.display = "block";

  releaseBtn.style.display = "inline-block";
  stopBtn.style.display = "none";
}

// Đóng popup
function closePopup() {
  popup.style.display = "none";
  overlay.style.display = "none";
}

releaseBtn.addEventListener("click", startReleasing);
stopBtn.addEventListener("click", stopReleasing);

function createStars(count = 100) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.top = Math.random() * 100 + "vh";
    star.style.left = Math.random() * 100 + "vw";
    star.style.animationDelay = Math.random() * 2 + "s";
    star.style.opacity = Math.random();
    star.style.width = star.style.height = Math.random() * 2 + "px";
    starsContainer.appendChild(star);
  }
}

createStars(150);