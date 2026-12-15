if (!customElements.get('pf-cart-discount')) {
  class PfCartDiscount extends HTMLElement {
    constructor() {
      super();
      this.isSubmitting = false;
      this.onApply = this.handleApply.bind(this);
      this.onKeyDown = this.handleKeyDown.bind(this);
    }

    connectedCallback() {
      this.input = this.querySelector('.pf-cart-discount__input');
      this.button = this.querySelector('.pf-cart-discount__apply');
      this.feedback = this.querySelector('.pf-cart-discount__feedback');
      if (!this.input || !this.button) return;

      this.button.addEventListener('click', this.onApply);
      this.input.addEventListener('keydown', this.onKeyDown);
    }

    disconnectedCallback() {
      if (this.button) this.button.removeEventListener('click', this.onApply);
      if (this.input) this.input.removeEventListener('keydown', this.onKeyDown);
    }

    handleKeyDown(event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.handleApply();
      }
    }

    showFeedback(message, type) {
      if (!this.feedback) return;
      this.feedback.textContent = message;
      this.feedback.classList.remove('pf-cart-discount__feedback--error', 'pf-cart-discount__feedback--success');
      if (type) this.feedback.classList.add(`pf-cart-discount__feedback--${type}`);
      this.feedback.hidden = !message;
    }

    async handleApply() {
      if (this.isSubmitting || !this.input || !this.button) return;
      const code = this.input.value.trim();

      if (!code) {
        this.showFeedback(this.dataset.msgEmpty || 'Please enter a discount code.', 'error');
        this.input.focus();
        return;
      }

      this.isSubmitting = true;
      this.button.disabled = true;
      this.input.disabled = true;
      this.showFeedback('', null);

      const updateUrl = this.dataset.updateUrl || (window.routes && window.routes.cart_update_url) || '/cart/update';

      try {
        const response = await fetch(`${updateUrl}.js`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            discount: code,
            sections: 'cart-drawer,cart-icon-bubble',
            sections_url: window.location.pathname,
          }),
        });

        const data = await response.json();
        const codes = Array.isArray(data.discount_codes) ? data.discount_codes : [];
        const matched = codes.find((entry) => entry.code && entry.code.toLowerCase() === code.toLowerCase());
        const hasApplied =
          (matched && matched.applicable === true) ||
          (Array.isArray(data.cart_level_discount_applications) && data.cart_level_discount_applications.length > 0);

        if (response.ok && hasApplied) {
          if (data.sections && data.sections['cart-drawer']) {
            const parsed = new DOMParser().parseFromString(data.sections['cart-drawer'], 'text/html');
            const newInner = parsed.querySelector('.drawer__inner');
            const currentInner = document.querySelector('#CartDrawer .drawer__inner');
            if (newInner && currentInner) {
              currentInner.innerHTML = newInner.innerHTML;
              const newDiscount = currentInner.querySelector('pf-cart-discount');
              if (newDiscount) {
                const newInput = newDiscount.querySelector('.pf-cart-discount__input');
                if (newInput) newInput.value = code;
                if (typeof newDiscount.showFeedback === 'function') {
                  newDiscount.showFeedback(this.dataset.msgApplied || 'Discount applied.', 'success');
                }
              }
            }
          } else {
            this.showFeedback(this.dataset.msgApplied || 'Discount applied.', 'success');
          }
        } else {
          this.showFeedback(this.dataset.msgInvalid || 'Invalid discount code.', 'error');
        }
      } catch (_err) {
        this.showFeedback(this.dataset.msgError || 'Could not apply discount code.', 'error');
      } finally {
        this.isSubmitting = false;
        if (this.button) this.button.disabled = false;
        if (this.input) this.input.disabled = false;
      }
    }
  }

  customElements.define('pf-cart-discount', PfCartDiscount);
}
