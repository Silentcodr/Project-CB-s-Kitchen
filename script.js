// Fade-in animation for reviews
const reviews = document.querySelectorAll('.review-card');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  reviews.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < triggerBottom) card.classList.add('visible');
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
