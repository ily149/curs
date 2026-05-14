export default class Accordion {
  constructor(listSelector, itemSelector) {
    this.lists = document.querySelectorAll(listSelector);
    this.itemSelector = itemSelector;

    if (this.lists.length) {
      this._init();
    }
  }

  _init() {
    this.lists.forEach((list) => {
      list.querySelectorAll(this.itemSelector).forEach((item) => {
        const trigger = item.querySelector('.accordion__trigger');
        trigger?.addEventListener('click', () => this._toggle(list, item));
      });
    });
  }

  _toggle(list, targetItem) {
    const isOpen = targetItem.classList.contains('is-open');
    this._closeAll(list);

    if (!isOpen) {
      this._open(targetItem);
    }
  }

  _open(item) {
    const trigger = item.querySelector('.accordion__trigger');
    const content = item.querySelector('.accordion__content');

    item.classList.add('is-open');
    trigger?.setAttribute('aria-expanded', 'true');
    content.style.maxHeight = `${content.scrollHeight}px`;
  }

  _closeAll(list) {
    list.querySelectorAll(this.itemSelector).forEach((item) => {
      const trigger = item.querySelector('.accordion__trigger');
      const content = item.querySelector('.accordion__content');

      item.classList.remove('is-open');
      trigger?.setAttribute('aria-expanded', 'false');
      if (content) {
        content.style.maxHeight = null;
      }
    });
  }
}
