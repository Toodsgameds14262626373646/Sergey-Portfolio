const cards = [...document.querySelectorAll('.work-card')];
const filters = [...document.querySelectorAll('.filter')];
const count = document.querySelector('.gallery-count');
const dialog = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxDescription = document.querySelector('.lightbox-description');
const lightboxCounter = document.querySelector('.lightbox-counter');
let visibleCards = cards;
let activeIndex = 0;
let lastFocused = null;

function updateFilter(filter) {
  visibleCards = cards.filter((card) => filter === 'all' || card.dataset.category === filter);
  cards.forEach((card) => { card.hidden = !visibleCards.includes(card); });
  filters.forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  count.innerHTML = `Показано ${String(visibleCards.length).padStart(2, '0')} ${visibleCards.length === 1 ? 'работа' : 'работ'} <span>·</span> 2026`;
}

function showCard(index) {
  activeIndex = (index + visibleCards.length) % visibleCards.length;
  const card = visibleCards[activeIndex];
  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.querySelector('img').alt;
  lightboxTitle.textContent = card.dataset.title;
  lightboxDescription.textContent = card.dataset.description;
  lightboxCounter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(visibleCards.length).padStart(2, '0')}`;
}

filters.forEach((button) => button.addEventListener('click', () => updateFilter(button.dataset.filter)));
cards.forEach((card) => card.addEventListener('click', () => {
  lastFocused = card;
  showCard(visibleCards.indexOf(card));
  dialog.showModal();
}));
document.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
document.querySelector('.lightbox-prev').addEventListener('click', () => showCard(activeIndex - 1));
document.querySelector('.lightbox-next').addEventListener('click', () => showCard(activeIndex + 1));
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => lastFocused?.focus());
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showCard(activeIndex - 1);
  if (event.key === 'ArrowRight') showCard(activeIndex + 1);
});

