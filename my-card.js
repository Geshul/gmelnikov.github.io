class MyCard extends HTMLElement {
  #shadow;
  #cardHeaderTitle;
  #cardSubHeader;

  static observedAttributes = ["header", "sub-header"];

  connectedCallback() {
    // Срабатывает, когда пользовательский элемент впервые добавляется в DOM.
    if (this.#shadow) {
      return;
    }
    this.#shadow = this.attachShadow({ mode: "open" });
    this.#createTemplate();
    this.#render();
  }

  disconnectedCallback() {
    // Срабатывает, когда пользовательский элемент удаляется из DOM.
  }
  adoptedCallback() {
    // Срабатывает, когда пользовательский элемент перемещён в новый документ.
  }
  attributeChangedCallback(name, oldValue, newValue) {
    // Срабатывает, когда наблюдаемому атрибуту добавляют, изменяют или удаляют значение.
    if (!this.#shadow) {
      return;
    }
    if (name === "header") {
      this.#cardHeaderTitle.textContent = newValue ?? "Default header";
    } else if (name === "sub-header") {
      this.#cardSubHeader.textContent = newValue ?? "Default sub-header";
    }
  }

  #createTemplate() {
    const template = document.createElement("template");
    template.innerHTML = `
      <style>
        :host {
          display: block;
          box-sizing: border-box;
          max-width: var(--card-max-width, 30rem);
          font-family: var(--card-font-family, "Inter var", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif);
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
          font-size: var(--card-font-size, 1rem);
          line-height: 1.5;
          color: var(--card-text-color, #334155);
        }
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        .card {
          border: 1px solid var(--card-border-color, #e2e8f0);
          border-radius: var(--card-radius, 8px);
          background: var(--card-background, #ffffff);
          box-shadow: var(--card-shadow, 0 1px 2px 0 rgba(0, 0, 0, 0.05));
        }

        .card-header {
          margin: 0;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid var(--card-border-color, #e2e8f0);
          border-radius: var(--card-radius, 8px) var(--card-radius, 8px) 0 0;
          background: var(--card-header-background, #f8fafc);
        }
        .card-header-title {
          margin: 0;
          font-size: var(--card-header-font-size, 1.125rem);
          font-weight: 600;
          line-height: 1.5;
          color: var(--card-header-color, #1e293b);
        }
        .card-sub-header {
          margin: 0.25rem 0 0;
          font-size: var(--card-sub-header-font-size, 0.875rem);
          line-height: 1.5;
          color: var(--card-sub-header-color, #64748b);
        }

        .card-body {
          padding: var(--card-body-padding, 1rem);
          border-radius: 0 0 var(--card-radius, 8px) var(--card-radius, 8px);
        }
      </style>
      <section class="card">
        <header class="card-header">
          <h2 class="card-header-title">Default header</h2>
          <p class="card-sub-header">Default sub-header</p>
        </header>
        <div class="card-body">
          <slot></slot>
        </div>
      </section>`;
    this.#shadow.append(template.content.cloneNode(true));

    this.#cardHeaderTitle = this.#shadow.querySelector(".card-header-title");
    this.#cardSubHeader = this.#shadow.querySelector(".card-sub-header");
  }

  #render() {
    this.#cardHeaderTitle.textContent = this.getAttribute("header") ?? "Default header";
    this.#cardSubHeader.textContent = this.getAttribute("sub-header") ?? "Default sub-header";
  }
}

customElements.define(document.currentScript.dataset.name, MyCard);
