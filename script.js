/* ==========================================================
   LIGHTBOX
========================================================== */
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbMeta = document.getElementById('lbMeta');
const lbClose = document.getElementById('lbClose');

const galItems = Array.from(document.querySelectorAll('.gal-item'));
let currentIndex = 0;

function openLight(index) {
  currentIndex = index;
  const item = galItems[index];

  const img = item.querySelector('img');
  lbImage.src = img.src;
  lbImage.alt = img.alt;
  lbMeta.textContent = item.querySelector('.gal-caption')?.innerText || '';

  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLight() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lbImage.src = '';
  document.body.style.overflow = '';
}

function nextImage() {
  currentIndex = (currentIndex + 1) % galItems.length;
  openLight(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + galItems.length) % galItems.length;
  openLight(currentIndex);
}

galItems.forEach((item, i) => {
  item.addEventListener('click', () => openLight(i));
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') openLight(i);
  });
});

// fechar clicando no X
lbClose.addEventListener('click', closeLight);

// fechar clicando fora da imagem
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLight();
});

// fechar com ESC
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;

  if (e.key === 'Escape') closeLight();
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
});


/* ==========================================================
   REVEAL ANIMATION
========================================================== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('revealed');
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el =>
  observer.observe(el)
);


/* ==========================================================
   ENTRAR (REDIRECIONAMENTO)
========================================================== */
function entrar(tipo) {
  if (tipo === 'vendedor') {
    window.location.href = 'vendedor.html';
  } else if (tipo === 'comprador') {
    window.location.href = 'comprador.html';
  }
}


/* ==========================================================
   CARROSSEL EM LOOP INFINITO (EQUIPE)
========================================================== */
const track = document.querySelector('.carousel-track');
const cards = Array.from(document.querySelectorAll('.member-card'));
const btnPrev = document.querySelector('.carousel-btn.prev');
const btnNext = document.querySelector('.carousel-btn.next');

let index = 0;
let cardWidth = cards[0].offsetWidth + 40;
let totalCards = track.children.length;

function moveCarousel(direction) {
  index += direction;

  track.style.transition = "transform 0.7s ease";
  track.style.transform = `translateX(-${index * cardWidth}px)`;

  setTimeout(() => {
    if (index >= totalCards / 2) {
      track.style.transition = "none";
      index = 0;
      track.style.transform = `translateX(0px)`;
    }
    else if (index < 0) {
      track.style.transition = "none";
      index = totalCards / 2 - 1;
      track.style.transform = `translateX(-${index * cardWidth}px)`;
    }
  }, 700);
}

btnNext.addEventListener('click', () => moveCarousel(1));
btnPrev.addEventListener('click', () => moveCarousel(-1));


/* ==========================================================
   FAQ
========================================================== */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const current = btn.parentElement;
    const all = document.querySelectorAll('.faq-item');

    all.forEach(item => {
      if (item !== current) item.classList.remove('open');
    });

    current.classList.toggle('open');
  });
});