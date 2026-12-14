(() => {
  const initializeProjectMenuShortcuts = () => {
    const menu = document.querySelector('#main-menu > ul, .js-project-menu > ul');
    if (!menu?.querySelector(':scope > li > a.overview') || menu.dataset.projectMenuShortcuts) return;

    const shortcuts = {
      overview: 'o',
      activity: 'a',
      roadmap: 'r',
      issues: 'i',
      'new-issue': 'n',
      'time-entries': 't',
      agile: 'g',
      documents: 'd',
      wiki: 'w',
      settings: 's',
      banner: 'b',
      periodictask: 'p',
    };

    const links = new Map();
    menu.dataset.projectMenuShortcuts = 'true';

    for (const [tab, key] of Object.entries(shortcuts)) {
      const link = menu.querySelector(`:scope > li > a.${tab}[href]`);
      if (!link) continue;

      links.set(key, link);
      link.setAttribute('aria-keyshortcuts', `Alt+${key.toUpperCase()}`);

      const letter = new RegExp(tab === 'time-entries' ? `\\b${key}` : key, 'i');
      const textNodes = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
      for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
        if (node.parentElement.closest('svg')) continue;
        const index = node.data.search(letter);
        if (index === -1) continue;

        const label = document.createElement('span');
        const mnemonic = document.createElement('span');
        mnemonic.className = 'project-menu-shortcut-letter';
        mnemonic.textContent = node.data[index];
        label.append(node.data.slice(0, index), mnemonic, node.data.slice(index + 1));
        node.replaceWith(label);
        break;
      }
    }

    const style = document.createElement('style');
    style.textContent = `
      [data-project-menu-shortcuts-alt] .project-menu-shortcut-letter {
        text-decoration: underline;
      }
    `;
    document.head.append(style);

    const hideLetters = () => menu.removeAttribute('data-project-menu-shortcuts-alt');

    window.addEventListener('keydown', (event) => {
      if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          event.getModifierState('AltGraph') || event.isComposing) return;

      menu.setAttribute('data-project-menu-shortcuts-alt', '');
      if (event.key === 'Alt') {
        event.preventDefault();
        return;
      }

      // Option can produce a symbol instead of a letter on macOS.
      const key = /^[a-z]$/i.test(event.key) ? event.key : /^Key([A-Z])$/.exec(event.code)?.[1];
      const link = links.get(key?.toLowerCase());
      if (!link) return;

      event.preventDefault();
      if (!event.repeat) link.click();
    }, true);

    window.addEventListener('keyup', (event) => {
      if (event.key === 'Alt' && menu.hasAttribute('data-project-menu-shortcuts-alt')) {
        event.preventDefault();
      }
      if (!event.altKey || event.key === 'Alt') hideLetters();
    }, true);
    window.addEventListener('blur', hideLetters);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeProjectMenuShortcuts, {once: true});
  } else {
    initializeProjectMenuShortcuts();
  }
})();
