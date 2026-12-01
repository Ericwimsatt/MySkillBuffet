(() => {
  const config = window.chooserConfig;
  const byId = id => document.getElementById(id);
  const device = byId('device');
  const controls = byId('controls');
  const toggle = byId('toggle-controls');
  const workspace = controls.parentElement;
  const status = byId('status');
  const shelf = byId('previews');
  const cards = new Set();
  const defaults = new URLSearchParams(config.groups.map(group => [group.id, group.default]));
  const fields = new Map();
  let selection;
  let nextPin = 1;

  document.title = config.title;
  byId('title').textContent = config.title;
  if (matchMedia('(max-width: 760px)').matches) device.value = '390';

  function showControls(visible) {
    controls.hidden = !visible;
    toggle.setAttribute('aria-expanded', String(visible));
    workspace.dataset.controls = visible ? 'open' : 'closed';
  }

  toggle.addEventListener('click', () => showControls(controls.hidden));

  function chosenOptions(settings) {
    return config.groups.map(group =>
      group.options.find(option => option.id === settings.get(group.id))
      ?? group.options.find(option => option.id === group.default)
    );
  }

  function normalize(settings) {
    return new URLSearchParams(chosenOptions(settings).map((option, index) =>
      [config.groups[index].id, option.id]
    ));
  }

  function buildField(group) {
    const field = document.createElement('div');
    field.className = 'field';
    const label = document.createElement('label');
    const select = document.createElement('select');
    select.id = 'option-' + group.id;
    select.name = group.id;
    label.htmlFor = select.id;
    label.textContent = group.label;
    for (const option of group.options) select.add(new Option(option.label, option.id));
    const swatches = document.createElement('span');
    swatches.className = 'swatches';
    swatches.setAttribute('aria-hidden', 'true');
    field.append(label, select, swatches);
    byId('fields').append(field);
    fields.set(group.id, { select, swatches });

    select.addEventListener('change', () => {
      const next = new URLSearchParams(selection);
      next.set(group.id, select.value);
      updateSelection(next);
    });
  }

  function paintFields(options) {
    for (const [index, group] of config.groups.entries()) {
      const option = options[index];
      const { select, swatches } = fields.get(group.id);
      select.value = option.id;
      swatches.replaceChildren();
      for (const color of option.swatches ?? []) {
        const sample = document.createElement('span');
        sample.className = 'swatch';
        sample.style.backgroundColor = color;
        swatches.append(sample);
      }
      swatches.hidden = !swatches.childElementCount;
    }
  }

  function resize(card) {
    const width = Number(device.value);
    const height = width === 390 ? 720 : 820;
    const scale = Math.min(card.area.clientWidth / width, 1);
    card.viewport.style.width = width * scale + 'px';
    card.viewport.style.height = height * scale + 'px';
    card.frame.style.width = width + 'px';
    card.frame.style.height = height + 'px';
    card.frame.style.transform = 'scale(' + scale + ')';
  }

  function renderCount() {
    const pinned = cards.size - 1;
    byId('count').textContent = pinned ? '1 live · ' + pinned + ' pinned' : '1 live preview';
  }

  function createCard(title, pinned = false) {
    const element = byId('preview-card').content.firstElementChild.cloneNode(true);
    const card = {
      element,
      area: element.querySelector('.preview-area'),
      viewport: element.querySelector('.viewport'),
      frame: element.querySelector('iframe'),
      open: element.querySelector('a'),
      summary: element.querySelector('.summary'),
    };
    element.querySelector('h2').textContent = title;
    card.frame.title = title;
    card.open.setAttribute('aria-label', 'Open ' + title.toLowerCase() + ' in a new tab');
    card.frame.addEventListener('load', () => sendSelection(card));
    if (pinned) {
      const remove = element.querySelector('button');
      remove.hidden = false;
      remove.setAttribute('aria-label', 'Remove ' + title.toLowerCase());
      remove.addEventListener('click', () => {
        card.observer.disconnect();
        cards.delete(card);
        element.remove();
        renderCount();
        byId('pin').focus();
      });
    }
    cards.add(card);
    shelf.append(element);
    card.observer = new ResizeObserver(() => resize(card));
    card.observer.observe(card.area);
    resize(card);
    renderCount();
    return card;
  }

  function sendSelection(card) {
    if (!card.url) return;
    const target = card.url.protocol === 'file:' ? '*' : card.url.origin;
    card.frame.contentWindow.postMessage({
      type: 'design-chooser:selection',
      selection: card.settings.toString(),
    }, target);
  }

  function paintCard(card, settings, options) {
    const src = options.find(option => option.src)?.src ?? config.preview;
    const url = new URL(src, location.href);
    const source = url.href.split('#')[0];
    url.hash = settings.toString();
    card.settings = settings;
    card.url = url;
    card.open.href = url.href;
    card.summary.textContent = options.map(option => option.label).join(' · ');
    if (card.source === source) {
      sendSelection(card);
    } else {
      card.source = source;
      card.frame.src = url.href;
    }
  }

  function updateSelection(settings) {
    selection = normalize(settings);
    const options = chosenOptions(selection);
    paintFields(options);
    paintCard(live, selection, options);
    byId('copy-fallback').hidden = true;
    status.textContent = '';
    history.replaceState(null, '', '#' + selection.toString());
  }

  async function copySelection() {
    const text = chosenOptions(selection)
      .map((option, index) => config.groups[index].label + ': ' + option.label)
      .join('\n');
    const fallback = byId('copy-fallback');
    try {
      await navigator.clipboard.writeText(text);
      fallback.hidden = true;
      status.textContent = 'Selection copied';
    } catch {
      const field = fallback.querySelector('textarea');
      field.value = text;
      fallback.hidden = false;
      field.focus();
      field.select();
      if (document.execCommand('copy')) {
        fallback.hidden = true;
        byId('copy').focus();
        status.textContent = 'Selection copied';
      }
    }
  }

  config.groups.forEach(buildField);
  const live = createCard('Live preview');
  updateSelection(new URLSearchParams(location.hash.slice(1)));
  window.addEventListener('hashchange', () =>
    updateSelection(new URLSearchParams(location.hash.slice(1)))
  );
  device.addEventListener('change', () => cards.forEach(resize));
  byId('reset').addEventListener('click', () => updateSelection(defaults));
  byId('copy').addEventListener('click', copySelection);
  byId('pin').addEventListener('click', () => {
    const card = createCard('Pinned ' + nextPin++, true);
    paintCard(card, selection, chosenOptions(selection));
  });
})();
