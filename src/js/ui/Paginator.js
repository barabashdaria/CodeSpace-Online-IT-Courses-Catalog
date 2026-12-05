export class Paginator {
  constructor(element, onChange) { this.element = element; this.onChange = onChange; }
  render(page, pages) {
    this.element.replaceChildren();
    const add = (label, target, disabled, current = false) => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = label; button.disabled = disabled;
      if (current) {button.setAttribute('aria-current', 'page');}
      button.addEventListener('click', () => this.onChange(target));
      this.element.append(button);
    };
    add('Previous', page - 1, page <= 1);
    for (let n = 1; n <= pages; n += 1) {add(String(n), n, false, n === page);}
    add('Next', page + 1, page >= pages);
  }
}
