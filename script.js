// === Ambil elemen-elemen utama ===
const popup = document.getElementById("checkoutPopup");
const closePopup = document.getElementById("closePopup");
const popupImg = document.getElementById("popupImg");
const popupName = document.getElementById("popupName");
const qtyValue = document.getElementById("qtyValue");
const minusBtn = document.getElementById("minusBtn");
const plusBtn = document.getElementById("plusBtn");
const stockText = document.querySelector(".stock strong");

let currentPrice = 0;
let quantity = 1;

// === Buka popup saat card diklik ===
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => {
    const imgSrc = card.querySelector(".card-img").src;
    const name = card.querySelector("h3").textContent;

    // Ambil harga dari info card
    const infoItems = card.querySelectorAll(".info span");
    let price = 0;

    infoItems.forEach((el) => {
      const txt = el.textContent;
      if (txt.includes("Rp")) {
        price = parseInt(txt.replace(/[^0-9]/g, ""));
      }
    });

    // Jika belum ada harga, pakai default
    if (!price) price = 100000;

    currentPrice = price;
    quantity = 1;

    // Update tampilan popup
    popupImg.src = imgSrc;
    popupName.textContent = name;
    qtyValue.textContent = quantity;
    stockText.textContent = "Rp " + price.toLocaleString("id-ID");

    popup.style.display = "flex";
  });
});

// === Tutup popup ===
closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

// === Tombol Quantity ===
minusBtn.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    qtyValue.textContent = quantity;
    updateTotal();
  }
});

plusBtn.addEventListener("click", () => {
  quantity++;
  qtyValue.textContent = quantity;
  updateTotal();
});

function updateTotal() {
  const total = currentPrice * quantity;
  stockText.textContent = "Rp " + total.toLocaleString("id-ID");
}

// === Navbar Scroll Effect (Marvin Glass) ===
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// === Hamburger Menu ===
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("open");
});

// Animasi Hamburger
hamburger.addEventListener("click", () => {
  const bars = hamburger.querySelectorAll("span");
  bars[0].classList.toggle("rotate1");
  bars[1].classList.toggle("fade");
  bars[2].classList.toggle("rotate2");
});
