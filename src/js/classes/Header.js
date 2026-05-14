export default class Header {
  constructor(headerId, scrollOffset = 20) {
    this.header = document.getElementById(headerId);
    this.scrollOffset = scrollOffset;

    if (this.header) {
      this._init();
    }
  }

  _init() {
    this._handleScroll();
    window.addEventListener('scroll', () => this._handleScroll(), { passive: true });
  }

  _handleScroll() {
    this.header.classList.toggle('is-scrolled', window.scrollY > this.scrollOffset);
  }
}
