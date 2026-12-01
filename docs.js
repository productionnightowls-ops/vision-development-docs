(() => {
  const pages = {
    'index.html': { title: 'Documentation' },
    'vision-loadingscreen.html': { title: 'Vision Loadingscreen' },
    'vision-resourcemanager.html': { title: 'Resource Manager' },
    'vision-rental.html': { title: 'Vision Rental' },
    'illenium-appearance.html': { title: 'Illenium Appearance' },
  };
  const groups = [
    { title: 'START HERE', links: [{ href: 'index.html', label: 'Documentation home' }] },
    { title: 'VISION DEVELOPMENT', links: [
      { href: 'vision-loadingscreen.html', label: 'Vision Loadingscreen', sections: [['overview', 'Overview'], ['install', 'Installation'], ['config', 'Configuration'], ['logo', 'Logo'], ['troubleshoot', 'Troubleshooting']] },
      { href: 'vision-resourcemanager.html', label: 'Resource Manager', sections: [['overview', 'Overview'], ['install', 'Installation'], ['permissions', 'Permissions'], ['config', 'Configuration'], ['troubleshoot', 'Troubleshooting']] },
      { href: 'vision-rental.html', label: 'Vision Rental', sections: [['overview', 'Player flow'], ['install', 'Installation'], ['creator', 'Station creator'], ['config', 'Configuration'], ['troubleshoot', 'Troubleshooting']] },
    ] },
    { title: 'COMMUNITY TOOLS', links: [{ href: 'illenium-appearance.html', label: 'Illenium Appearance', sections: [['overview', 'Overview'], ['install', 'Installation'], ['configure', 'Configuration'], ['shops', 'Shop locations'], ['troubleshoot', 'Troubleshooting']] }] },
  ];
  const pathname = location.pathname.split('/').pop() || 'index.html';
  const current = pages[pathname] ? pathname : 'index.html';
  document.body.classList.add('docs-shell');
  const sidebar = document.createElement('aside');
  sidebar.className = 'docs-sidebar';
  sidebar.setAttribute('aria-label', 'Documentation navigation');
  sidebar.innerHTML = `
    <a class="sidebar-brand" href="index.html"><img src="logonew.png" alt="" /><span>VISION <b>DEVELOPMENT</b><small>DOCUMENTATION</small></span></a>
    <label class="sidebar-search"><span>⌕</span><input id="docs-search" type="search" placeholder="Search docs..." aria-label="Search documentation" /><kbd>CTRL K</kbd></label>
    <nav class="sidebar-nav">${groups.map(group => `<section class="sidebar-group"><h2>${group.title}</h2>${group.links.map(item => `<div class="sidebar-entry"><a class="sidebar-link${current === item.href ? ' active' : ''}" data-nav-label="${item.label.toLowerCase()}" href="${item.href}"${current === item.href ? ' aria-current="page"' : ''}>${item.label}</a>${current === item.href && item.sections ? `<div class="sidebar-subnav">${item.sections.map(([id, label]) => `<a class="sidebar-sublink" href="${item.href}#${id}" data-nav-label="${label.toLowerCase()}">${label}</a>`).join('')}</div>` : ''}</div>`).join('')}</section>`).join('')}</nav>
    <div class="sidebar-bottom"><a class="sidebar-store" href="https://visiondevelopment.tebex.io/" target="_blank" rel="noreferrer"><span>Browse the Tebex store</span><b>↗</b></a><span class="sidebar-caption">VISION DEVELOPMENT · FIVE M</span></div>`;
  document.body.prepend(sidebar);

  const header = document.querySelector('.topbar');
  if (header) {
    const storeButton = header.querySelector('.store-button');
    const storeHtml = storeButton ? storeButton.outerHTML : '<a class="store-button" href="https://visiondevelopment.tebex.io/" target="_blank" rel="noreferrer">Visit store <span>↗</span></a>';
    header.classList.add('docs-topbar');
    header.innerHTML = `<button class="sidebar-toggle" type="button" aria-label="Open documentation menu" aria-expanded="false"><span></span><span></span></button><div class="topbar-title"><span>Docs</span><b>/</b>${pages[current].title}</div>${storeHtml}`;
  }

  const backdrop = document.createElement('button');
  backdrop.className = 'sidebar-backdrop';
  backdrop.type = 'button';
  backdrop.setAttribute('aria-label', 'Close documentation menu');
  document.body.append(backdrop);
  const toggle = document.querySelector('.sidebar-toggle');
  const openMenu = () => {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
    toggle?.setAttribute('aria-expanded', 'true');
  };
  const closeMenu = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
    toggle?.setAttribute('aria-expanded', 'false');
  };
  toggle?.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    backdrop.classList.toggle('show', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  backdrop.addEventListener('click', closeMenu);
  sidebar.querySelectorAll('.sidebar-link').forEach(link => link.addEventListener('click', closeMenu));

  const search = document.querySelector('#docs-search');
  search?.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    sidebar.querySelectorAll('.sidebar-group').forEach(group => {
      const entries = [...group.querySelectorAll('.sidebar-entry')];
      let matches = 0;
      entries.forEach(entry => {
        const parent = entry.querySelector('.sidebar-link');
        const children = [...entry.querySelectorAll('.sidebar-sublink')];
        const parentMatch = parent.dataset.navLabel.includes(query);
        const childMatch = children.some(link => link.dataset.navLabel.includes(query));
        const visible = !query || parentMatch || childMatch;
        entry.hidden = !visible;
        parent.hidden = !parentMatch && !!query && !childMatch;
        children.forEach(link => { link.hidden = !!query && !link.dataset.navLabel.includes(query); });
        if (visible) matches++;
      });
      group.hidden = matches === 0;
    });
  });
  document.addEventListener('keydown', event => {
    if ((event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))) {
      event.preventDefault();
      if (window.innerWidth <= 700) openMenu();
      search?.focus();
    }
    if (event.key === 'Escape') {
      if (search) { search.value = ''; search.dispatchEvent(new Event('input')); search.blur(); }
      closeMenu();
    }
  });
})();
