export default class ScrollAnimator {
  constructor(selector, options = {}) {
    this.items = document.querySelectorAll(selector);
    this.options = {
      threshold: options.threshold ?? 0.15,
      rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
    };

    if (this.items.length) {
      this._init();
    }
  }

  _init() {
    if (!('IntersectionObserver' in window)) {
      this.items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, this.options);

    this.items.forEach((item) => observer.observe(item));
  }
}
