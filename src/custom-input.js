class CustomInput extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <input type="text" id="input" placeholder="Type here..." style="margin: 5px; padding: 5px;" />
    `;
  }

  connectedCallback() {
    const inputEl = this.shadowRoot.getElementById('input');
    
    inputEl.addEventListener('input', (e) => {
      // Broadcast the event outside the Shadow DOM
      this.dispatchEvent(new CustomEvent('input-changed', {
        detail: { 
          name: this.getAttribute('name'), 
          value: e.target.value 
        },
        bubbles: true,   // Allows event delegation
        composed: true   // Pierces the Shadow DOM
      }));
    });
  }
}

customElements.define('custom-input', CustomInput);