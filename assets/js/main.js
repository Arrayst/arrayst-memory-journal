(() => {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');
  if (toggle && navigation) {
    toggle.addEventListener('click', () => {
      const open = navigation.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  const toc = document.querySelector('.post-toc');
  const content = document.querySelector('.gh-content');
  if (toc && content) {
    const headings = [...content.querySelectorAll('h2, h3')];
    headings.forEach((heading, index) => {
      if (!heading.id) heading.id = `section-${index + 1}`;
      const link = document.createElement('a');
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent;
      link.dataset.level = heading.tagName.slice(1);
      toc.append(link);
    });
    if (!headings.length) toc.closest('.post-toc-wrap')?.remove();
  }
})();
