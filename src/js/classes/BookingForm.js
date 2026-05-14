export default class BookingForm {
  constructor(modalId, options = {}) {
    this.modal = document.getElementById(modalId);
    this.formEl = document.getElementById(options.formId);
    this.successEl = document.getElementById(options.successId);
    this.triggerEls = document.querySelectorAll(options.triggerSelector);
    this.steps = this.modal?.querySelectorAll('[data-step]') ?? [];
    this.summaryEl = document.getElementById('bookingSummary');
    this.currentStep = 0;
    this.lastFocused = null;
    this.focusableSelector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',');

    if (this.modal && this.formEl && this.steps.length) {
      this._init();
    }
  }

  _init() {
    this.modal
      .querySelectorAll('[data-modal-close]')
      .forEach((el) => el.addEventListener('click', () => this.close()));

    this.triggerEls.forEach((el) => {
      el.addEventListener('click', (event) => {
        event.preventDefault();
        this.reset();
        this.open();
      });
    });

    this.formEl.querySelectorAll('[data-next]').forEach((button) => {
      button.addEventListener('click', () => this.next());
    });

    this.formEl.querySelectorAll('[data-prev]').forEach((button) => {
      button.addEventListener('click', () => this.prev());
    });

    this.formEl.addEventListener('submit', (event) => this._handleSubmit(event));
    this.formEl.addEventListener('input', () => this._updateSummary());
    this.formEl.addEventListener('change', () => this._updateSummary());

    document.addEventListener('keydown', (event) => {
      if (!this.modal.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        this.close();
      }

      if (event.key === 'Tab') {
        this._trapFocus(event);
      }
    });

    this._setMinDate();
    this._showStep(0);
  }

  open() {
    this.lastFocused = document.activeElement;
    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    this._setMinDate();
    this._showStep(this.currentStep);

    window.requestAnimationFrame(() => {
      this._getFocusable()[0]?.focus();
    });
  }

  close() {
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    this.lastFocused?.focus?.();
  }

  reset() {
    this.formEl.reset();
    this.currentStep = 0;
    this.successEl.classList.remove('is-active');
    this.steps.forEach((step) => step.classList.remove('is-active'));
    this.formEl.querySelectorAll('.form-field__error').forEach((el) => {
      el.textContent = '';
    });
    this._updateSummary();
  }

  next() {
    if (!this._validateStep(this.currentStep)) return;

    this.currentStep = Math.min(this.currentStep + 1, this.steps.length - 1);
    this._showStep(this.currentStep);
    this._updateSummary();
  }

  prev() {
    this.currentStep = Math.max(this.currentStep - 1, 0);
    this._showStep(this.currentStep);
  }

  _handleSubmit(event) {
    event.preventDefault();

    if (!this._validateStep(this.currentStep)) return;

    this.steps.forEach((step) => step.classList.remove('is-active'));
    this.successEl.classList.add('is-active');
    this.successEl.focus();
  }

  _showStep(index) {
    this.steps.forEach((step, stepIndex) => {
      step.classList.toggle('is-active', stepIndex === index);
    });
  }

  _validateStep(index) {
    const step = this.steps[index];
    let isValid = true;

    step.querySelectorAll('input').forEach((input) => {
      if (input.type === 'radio') return;

      const error = input.closest('.form-field')?.querySelector('.form-field__error');
      const message = this._getInputError(input);

      if (error) {
        error.textContent = message;
      }

      if (message) {
        isValid = false;
      }
    });

    const radioNames = [...step.querySelectorAll('input[type="radio"][required]')].map(
      (input) => input.name,
    );

    [...new Set(radioNames)].forEach((name) => {
      const checked = this.formEl.querySelector(`input[name="${name}"]:checked`);
      const error = this.formEl.querySelector(`[data-radio-error="${name}"]`);

      if (error) {
        error.textContent = checked ? '' : 'Выберите вариант';
      }

      if (!checked) {
        isValid = false;
      }
    });

    return isValid;
  }

  _getInputError(input) {
    if (input.required && !input.value.trim()) {
      return 'Заполните поле';
    }

    if (input.type === 'date' && input.value) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(`${input.value}T00:00:00`);

      if (selectedDate < today) {
        return 'Выберите будущую дату';
      }
    }

    if (input.type === 'number' && input.value) {
      const value = Number(input.value);
      const min = Number(input.min || 1);
      const max = Number(input.max || 20);

      if (value < min || value > max) {
        return `Введите значение от ${min} до ${max}`;
      }
    }

    if (input.type === 'email' && input.value && !input.validity.valid) {
      return 'Проверьте email';
    }

    if (input.type === 'tel' && input.value && input.value.trim().length < 5) {
      return 'Проверьте телефон';
    }

    return '';
  }

  _updateSummary() {
    if (!this.summaryEl) return;

    const data = new FormData(this.formEl);
    const date = data.get('date') || 'дата';
    const time = data.get('time') || 'время';
    const guests = data.get('guests') || 'количество гостей';
    const hall = data.get('hall') || 'зал';

    this.summaryEl.textContent = `Сводка бронирования: ${date}, ${time}, ${guests} гост., ${hall}.`;
  }

  _setMinDate() {
    const dateInput = this.formEl.querySelector('input[type="date"]');
    if (!dateInput) return;

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  _getFocusable() {
    return [...this.modal.querySelectorAll(this.focusableSelector)].filter((el) => {
      const isVisible = el.offsetParent !== null || el === this.successEl;
      return isVisible;
    });
  }

  _trapFocus(event) {
    const focusable = this._getFocusable();
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
