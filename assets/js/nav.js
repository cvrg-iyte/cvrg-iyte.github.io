(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const setMenu = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) setMenu(false);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  const desktop = window.matchMedia('(min-width: 761px)');
  desktop.addEventListener('change', (event) => { if (event.matches) setMenu(false); });

  const search = document.querySelector('#publication-search');
  if (search) {
    const year = document.querySelector('#publication-year');
    const type = document.querySelector('#publication-type');
    const count = document.querySelector('#publication-count');
    const reset = document.querySelector('#reset-filters');
    const empty = document.querySelector('#publication-empty');
    const entries = [...document.querySelectorAll('[data-publication]')].map((element) => ({
      element,
      text: element.textContent.toLocaleLowerCase(),
      year: element.dataset.year,
      type: element.dataset.type,
    }));
    const filter = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const terms = query.split(/\s+/).filter(Boolean);
      let visible = 0;
      for (const entry of entries) {
        const show = terms.every((term) => entry.text.includes(term)) &&
          (year.value === 'all' || entry.year === year.value) &&
          (type.value === 'all' || entry.type === type.value);
        entry.element.hidden = !show;
        if (show) visible++;
      }
      count.textContent = `${visible} ${visible === 1 ? 'publication' : 'publications'}${visible !== entries.length ? ` of ${entries.length}` : ''}`;
      reset.hidden = !query && year.value === 'all' && type.value === 'all';
      empty.hidden = visible > 0;
    };
    const clear = () => {
      search.value = '';
      year.value = 'all';
      type.value = 'all';
      filter();
      search.focus();
    };
    search.addEventListener('input', filter);
    year.addEventListener('change', filter);
    type.addEventListener('change', filter);
    reset.addEventListener('click', clear);
    document.querySelector('#empty-reset')?.addEventListener('click', clear);
    filter();
  }

  const projectButtons = [...document.querySelectorAll('[data-project-filter]')];
  if (projectButtons.length) {
    const projects = [...document.querySelectorAll('[data-project]')];
    const applyTopic = (topic) => {
      const selected = projectButtons.some((button) => button.dataset.projectFilter === topic) ? topic : 'all';
      let visible = 0;
      for (const project of projects) {
        project.hidden = selected !== 'all' && project.dataset.topic !== selected;
        if (!project.hidden) visible++;
      }
      projectButtons.forEach((button) => {
        const active = button.dataset.projectFilter === selected;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      const count = document.querySelector('#project-result-count');
      if (count) count.textContent = `${visible} research projects shown`;
    };
    projectButtons.forEach((button) => button.addEventListener('click', () => {
      const topic = button.dataset.projectFilter;
      history.replaceState(null, '', topic === 'all' ? location.pathname + location.search : '#' + topic);
      applyTopic(topic);
    }));
    window.addEventListener('hashchange', () => applyTopic(location.hash.slice(1)));
    applyTopic(location.hash.slice(1));
  }
})();
