export default class MobileNav {
  constructor(buttonId, navId) {
    this.button = document.getElementById(buttonId);
    this.nav = document.getElementById(navId);

    if (this.button && this.nav) {
      this._init();
    }
  }

  _init() {
    this.button.addEventListener('click', () => this.toggle());
    this.nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => this.close());
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        this.close();
      }
    });
  }

  toggle() {
    const isOpen = this.nav.classList.toggle('is-open');
    this.button.classList.toggle('is-open', isOpen);
    this.button.setAttribute('aria-expanded', String(isOpen));
  }

  close() {
    this.nav.classList.remove('is-open');
    this.button.classList.remove('is-open');
    this.button.setAttribute('aria-expanded', 'false');
  }
}
