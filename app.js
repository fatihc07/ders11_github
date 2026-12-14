// 0) Açılış Preloader (diğer kodlardan bağımsız, kesin 5 saniye sonra kapanır)
const preloaderEl = document.getElementById("mcPreloader");
if (preloaderEl) {
  setTimeout(() => {
    preloaderEl.classList.add("hidden");
    const modalEl = document.getElementById("campaignModal");
    if (modalEl && window.bootstrap) {
      new bootstrap.Modal(modalEl).show();
    }
  }, 5000);
}

const burgers = [
  {
    name: "Big Mac",
    calories: "550 kcalll",
    protein: "25 g",
    desc: "İki kat %100 dana köftesi, özel Big Mac sosu, erimiş peynir ve taze marul.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Quarter Pounder",
    calories: "520 kcal",
    protein: "30 g",
    desc: "Kalın %100 dana köftesi, çift cheddar peyniri, turşu ve soğan uyumu.",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "McChicken",
    calories: "400 kcal",
    protein: "16 g",
    desc: "Çıtır tavuk fileto, taze marul ve hafif mayonez sosu ile klasik lezzet.",
    img: "https://images.unsplash.com/photo-1619250907419-7840b8a8f49d?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Double Cheeseburger",
    calories: "450 kcal",
    protein: "25 g",
    desc: "İki adet dana köftesi, iki dilim erimiş cheddar, ketçap ve hardal.",
    img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "McRoyal",
    calories: "510 kcal",
    protein: "28 g",
    desc: "Sulu dana köftesi, cheddar peyniri, taze domates ve özel sos.",
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80"
  }
];

const recommendations = [
  { name: "Big Mac", cal: "550 kcal", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80" },
  { name: "Quarter Pounder", cal: "520 kcal", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80" },
  { name: "McChicken", cal: "400 kcal", img: "https://images.unsplash.com/photo-1619250907419-7840b8a8f49d?auto=format&fit=crop&w=500&q=80" },
  { name: "Double Cheese", cal: "450 kcal", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80" },
  { name: "McRoyal", cal: "510 kcal", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=500&q=80" },
  { name: "Crispy Chicken", cal: "470 kcal", img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=500&q=80" },
  { name: "BBQ Burger", cal: "540 kcal", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=500&q=80" },
  { name: "Cheeseburger", cal: "300 kcal", img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=500&q=80" }
];

// 1) Üstteki 5'li Hamburger Menüsü ve Besin Değerleri
const burgerTabsEl = document.getElementById("burgerTabs");
const burgerTitleEl = document.getElementById("burgerTitle");
const burgerDescEl = document.getElementById("burgerDesc");
const burgerCalEl = document.getElementById("burgerCalories");
const burgerProtEl = document.getElementById("burgerProtein");
const burgerImgEl = document.getElementById("burgerPreviewImg");

function selectBurger(index) {
  const item = burgers[index];
  burgerTabsEl.querySelectorAll(".burger-tab-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === index);
  });

  burgerImgEl.style.opacity = "0.4";
  setTimeout(() => {
    burgerTitleEl.textContent = item.name;
    burgerDescEl.textContent = item.desc;
    burgerCalEl.textContent = item.calories;
    burgerProtEl.textContent = item.protein;
    burgerImgEl.src = item.img;
    burgerImgEl.alt = item.name;
    burgerImgEl.style.opacity = "1";
  }, 140);
}

burgers.forEach((burger, index) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `burger-tab-btn${index === 0 ? " active" : ""}`;
  btn.textContent = burger.name;
  btn.addEventListener("click", () => selectBurger(index));
  burgerTabsEl.appendChild(btn);
});

selectBurger(0);

// 2) Alt Satırdaki 4'lü Öneri Kartları Carousel'i
const recTrackEl = document.getElementById("recTrack");
const recPrevBtn = document.getElementById("recPrev");
const recNextBtn = document.getElementById("recNext");

recommendations.forEach((rec) => {
  const wrapper = document.createElement("div");
  wrapper.className = "rec-card-wrapper";
  wrapper.innerHTML = `
    <div class="rec-card">
      <img src="${rec.img}" alt="${rec.name}" loading="lazy">
      <div class="p-3">
        <h6 class="fw-bold mb-1 text-white">${rec.name}</h6>
        <span class="small text-warning fw-semibold">${rec.cal}</span>
      </div>
    </div>
  `;
  recTrackEl.appendChild(wrapper);
});

let recIndex = 0;

function getVisibleCount() {
  if (window.innerWidth < 576) return 1;
  if (window.innerWidth < 992) return 2;
  return 4;
}

function updateRecCarousel() {
  const visible = getVisibleCount();
  const maxIndex = Math.max(0, recommendations.length - visible);
  if (recIndex > maxIndex) recIndex = 0;
  if (recIndex < 0) recIndex = maxIndex;
  const shiftPercent = (100 / visible) * recIndex;
  recTrackEl.style.transform = `translateX(-${shiftPercent}%)`;
}

recPrevBtn.addEventListener("click", () => {
  recIndex--;
  updateRecCarousel();
});

recNextBtn.addEventListener("click", () => {
  recIndex++;
  updateRecCarousel();
});

window.addEventListener("resize", updateRecCarousel);

// 3) Türkiye'nin En Büyük 10 Şehri: Arama + Select + Sağ Bilgi & Fotoğraf
const cities = [
  {
    name: "İstanbul",
    desc: "İki kıtayı birleştiren metropol; boğaz manzarası, tarihi yarımadası ve her semtindeki restoranlarıyla lezzet durağı.",
    img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Ankara",
    desc: "Türkiye'nin başkenti; düzenli bulvarları, parkları ve hareketli şehir yaşamıyla öne çıkar.",
    img: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "İzmir",
    desc: "Ege'nin incisi; Kordon boyu, sıcak iklimi ve keyifli sahil kültürüyle her mevsim canlı.",
    img: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Bursa",
    desc: "Yeşil doğası, Uludağ'ı ve köklü tarihiyle Marmara'nın en önemli sanayi ve kültür merkezlerinden biri.",
    img: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Antalya",
    desc: "Turizmin başkenti; masmavi koyları, güneşli havası ve yıl boyu süren enerjisiyle bilinir.",
    img: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Konya",
    desc: "Geniş ovaları, tarihi mirası ve misafirperverliğiyle İç Anadolu'nun kalbi.",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Adana",
    desc: "Seyhan Nehri kıyısında, sıcak iklimi ve zengin mutfak kültürüyle Akdeniz'in enerjik şehri.",
    img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Şanlıurfa",
    desc: "Göbeklitepe'den Balıklıgöl'e uzanan binlerce yıllık tarihiyle Güneydoğu'nun kadim şehri.",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Gaziantep",
    desc: "UNESCO gastronomi şehri; eşsiz lezzetleri, çarşıları ve dinamik yapısıyla öne çıkar.",
    img: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Kocaeli",
    desc: "İzmit Körfezi kıyısında, sanayi, doğa ve ulaşım ağlarının kesiştiği güçlü Marmara kenti.",
    img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=80"
  }
];

const citySearchInput = document.getElementById("citySearchInput");
const citySelect = document.getElementById("citySelect");
const cityTitle = document.getElementById("cityTitle");
const cityDesc = document.getElementById("cityDesc");
const cityPhoto = document.getElementById("cityPhoto");

function renderCityOptions(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("tr-TR");
  const filtered = cities.filter((c) => c.name.toLocaleLowerCase("tr-TR").includes(query));

  citySelect.innerHTML = "";
  filtered.forEach((city) => {
    const opt = document.createElement("option");
    opt.value = city.name;
    opt.textContent = city.name;
    citySelect.appendChild(opt);
  });

  if (filtered.length > 0) {
    showCity(filtered[0].name);
  }
}

function showCity(cityName) {
  const city = cities.find((c) => c.name === cityName);
  if (!city) return;
  cityTitle.textContent = city.name;
  cityDesc.textContent = city.desc;
  cityPhoto.src = city.img;
  cityPhoto.alt = city.name;
}

citySearchInput.addEventListener("input", (e) => renderCityOptions(e.target.value));
citySelect.addEventListener("change", (e) => showCity(e.target.value));
renderCityOptions();

// 4) Parallax Efekti (Fare ile yumuşak hareket)
const parallaxSection = document.querySelector(".parallax-section");
const parallaxItems = document.querySelectorAll(".parallax-item");

if (parallaxSection) {
  parallaxSection.addEventListener("mousemove", (e) => {
    const rect = parallaxSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    parallaxItems.forEach((el) => {
      const speed = Number(el.dataset.speed || 10);
      el.style.transform = `translate3d(${x * speed}px, ${y * speed}px, 0)`;
    });
  });

  parallaxSection.addEventListener("mouseleave", () => {
    parallaxItems.forEach((el) => {
      el.style.transform = "translate3d(0, 0, 0)";
    });
  });
}

// 5) Pikachu Hover Sesi (Web Audio API)
const mascotEl = document.querySelector(".cartoon-mascot");
let audioCtx = null;

function playMascotSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(660, now);
  osc.frequency.exponentialRampToValueAtTime(1180, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);

  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.22);
}

if (mascotEl) {
  mascotEl.addEventListener("mouseenter", playMascotSound);
  mascotEl.addEventListener("click", playMascotSound);
}
