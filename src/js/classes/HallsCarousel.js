export default class HallsCarousel {
  constructor({ sliderId, trackId, prevBtnId, nextBtnId }) {
    this.slider = document.getElementById(sliderId);
    this.track = document.getElementById(trackId);
    this.prevBtn = document.getElementById(prevBtnId);
    this.nextBtn = document.getElementById(nextBtnId);
    this.dotsContainer = this.slider?.querySelector('.halls-slider__dots');
    this.cards = this.track ? [...this.track.children] : [];
    this.currentIndex = 0;

    if (this.slider && this.track && this.prevBtn && this.nextBtn) {
      this._init();
    }
  }

  _init() {
    this._createDots();
    this._bindEvents();
    this._updateState();
  }

  _bindEvents() {
    this.prevBtn.addEventListener('click', () => this.scroll(-1));
    this.nextBtn.addEventListener('click', () => this.scroll(1));
    this.track.addEventListener('scroll', () => this._updateState(), { passive: true });
    window.addEventListener('resize', () => this._updateState(), { passive: true });
  }

  scroll(direction) {
    const card = this.cards[this.currentIndex];
    const step = card ? card.getBoundingClientRect().width + 16 : this.track.clientWidth;
    this.track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  _createDots() {
    if (!this.dotsContainer) return;

    this.dotsContainer.innerHTML = '';
    this.cards.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'halls-slider__dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Показать зал ${index + 1}`);
      dot.addEventListener('click', () => {
        this.cards[index].scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'start',
        });
      });
      this.dotsContainer.append(dot);
    });
  }

  _updateState() {
    const maxScroll = this.track.scrollWidth - this.track.clientWidth - 2;
    this.prevBtn.disabled = this.track.scrollLeft <= 2;
    this.nextBtn.disabled = this.track.scrollLeft >= maxScroll;

    this.currentIndex = this._getCurrentIndex();
    this.dotsContainer?.querySelectorAll('.halls-slider__dot').forEach((dot, index) => {
      dot.classList.toggle('is-active', index === this.currentIndex);
    });
  }

  _getCurrentIndex() {
    const trackLeft = this.track.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    this.cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }
}
