(() => {
  'use strict';
  const track = document.getElementById('tour-reviews-track');
  if (!track) return;
  const cards = [...track.querySelectorAll('.tour-review-card')];
  const buttons = [...document.querySelectorAll('[data-review-direction]')];
  const move = direction => {
    const card = cards[0];
    if (!card) return;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };
  buttons.forEach(button => button.addEventListener('click', () => move(Number(button.dataset.reviewDirection) || 1)));
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
})();
