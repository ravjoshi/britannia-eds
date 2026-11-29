/**
 * contact — the live Contact module (/contact): display title, three icon tabs (>= 768px) / a dark
 * select (< 768px) swapping one white panel: Our Offices (office cards + verification note),
 * Consumer Feedback (intro copy + "Submit your details" form card) and International Business
 * ("Business Inquiry" form card with the category picker).
 *
 * Section schema: stardust/eds-schema/contact.json § contact.
 * Decode tier: template-slotted shell (title, tab bar, panel frame) + reconstructive panels (office
 * cards and form fields are repeat groups, classified by content — never by row index).
 *
 * Authoring rows (one block table):
 *   title row (one cell): the <h1>
 *   tab row (2 cells): icon picture | tab title paragraph — opens a panel; the rows below are its
 *     content
 *   office row (3 cells): name | address (lines split by <br>) | phone paragraph
 *   text row (one cell): copy (headings, paragraphs, mailto links). Inside a panel holding form
 *     fields, the last text row with a heading before the first field is the form head (heading +
 *     "* Denotes mandatory fields" note); text rows after it are form subheadings; text rows before
 *     it are the panel's intro copy (left column).
 *   field row (5 cells): label (optional 2nd paragraph = hint line) | placeholder (select: first
 *     paragraph + <ul> of options; choice: <ul> of category items; file: button text) |
 *     type (text, number, email, tel, date, select, textarea, file, choice, submit) | field name |
 *     options: "maxlength 30", layout half / third (default full width), stack (column field),
 *     narrow (75 % control), accent (red uppercase label), spaced (gap below the row).
 *   A trailing "*" in the label marks a mandatory field (as on live).
 *
 * regulated-pii (stardust/dynamic-features.md #10/#11): the forms are rebuilt, submission is
 * DISABLED until a secured endpoint (incl. file upload, retention, grievance routing) is connected.
 * Submit is prevented and the status line says no backend is connected; nothing leaves the page.
 *
 * @ew-exempt derived — the < 768px select options repeat the authored tab titles (presentational)
 * @ew-exempt config — field type, name and options cells (cells 3–5) are never displayed
 * @ew-exempt derived — placeholder text, select options, the upload button text and the submit
 *   label are rendered as control attributes / <option>s / button text (form controls cannot host
 *   the editor)
 */

const TYPES = ['text', 'number', 'email', 'tel', 'date', 'select', 'textarea', 'file', 'choice', 'submit'];
const STATUS_TEXT = 'Submission is not available: no backend connected.';
const SIZER = 'data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20version=%271.1%27%20width=%2748%27%20height=%2748%27/%3e';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

const div = (className, ...children) => el('div', className, ...children);

// read-only: decisions and attribute values, never displayed authored copy (EW1)
const text = (node) => (node ? node.textContent.trim() : '');

function cellNodes(cell) {
  if (!cell) return [];
  const kids = [...cell.children];
  if (kids.length) return kids;
  // HARNESS-ONLY fallback (EW5): a bare text cell — move the text node into a <p>
  if (cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return [];
}

function frame(media) {
  const sizer = document.createElement('img');
  sizer.alt = '';
  sizer.setAttribute('aria-hidden', 'true');
  sizer.src = SIZER;
  return el('span', 'nimg', el('span', 'nimg-sizer', sizer), media);
}

function parseOptions(raw) {
  const out = { attrs: {}, flags: new Set() };
  raw.split(/[,;]/).forEach((part) => {
    const token = part.trim().toLowerCase();
    const [, key, value] = token.match(/^(maxlength|minlength|min|max)\s*[:=]?\s*(\d+)$/) || [];
    if (key) out.attrs[key] = value;
    else if (token) out.flags.add(token);
  });
  return out;
}

function classify(row) {
  const cells = [...row.children];
  const type = text(cells[2]).toLowerCase();
  if (cells.length >= 3 && TYPES.includes(type)) return { kind: 'field', cells, type };
  if (cells.length === 2 && cells[0].querySelector('picture, img')) return { kind: 'tab', cells };
  if (cells.length === 3) return { kind: 'office', cells };
  return { kind: 'text', cells };
}

function parse(block) {
  const title = [];
  const panels = [];
  [...block.children].forEach((row) => {
    const item = classify(row);
    if (item.kind === 'tab') {
      panels.push({
        pic: item.cells[0].querySelector('picture') || item.cells[0].querySelector('img'),
        label: cellNodes(item.cells[1]),
        rows: [],
      });
      return;
    }
    const panel = panels[panels.length - 1];
    if (!panel) {
      title.push(...item.cells.flatMap(cellNodes));
      return;
    }
    panel.rows.push(item);
  });
  return { title, panels };
}

/* ---------- form ---------- */

function buildControl(field, id) {
  const { type, placeholderCell, opts } = field;
  let control;
  if (type === 'select') {
    control = document.createElement('select');
    const items = placeholderCell ? [...placeholderCell.querySelectorAll('li')] : [];
    const ph = text(placeholderCell && placeholderCell.querySelector('p'));
    if (ph) {
      const first = document.createElement('option');
      first.value = '';
      first.textContent = ph;
      control.append(first);
    }
    items.forEach((li) => {
      const opt = document.createElement('option');
      opt.value = text(li);
      opt.textContent = text(li);
      control.append(opt);
    });
  } else if (type === 'textarea') {
    control = document.createElement('textarea');
  } else {
    control = document.createElement('input');
    control.type = type === 'date' ? 'text' : type;
  }
  if (type !== 'select' && type !== 'file') {
    const ph = text(placeholderCell);
    if (ph) control.placeholder = ph;
  }
  control.id = id;
  control.name = field.name;
  control.setAttribute('autocomplete', field.name);
  Object.entries(opts.attrs).forEach(([k, v]) => control.setAttribute(k, v));
  if (field.required) control.setAttribute('aria-required', 'true');
  if (opts.flags.has('narrow')) control.classList.add('contact-form-narrow');
  return control;
}

function errorLine() {
  return el('p', 'contact-form-error');
}

function labelFor(field, id) {
  const [main, ...hints] = field.labelNodes;
  const label = div('contact-form-label');
  label.id = `${id}-label`;
  if (main) label.append(main);
  if (field.opts.flags.has('accent')) label.classList.add('contact-form-label-accent');
  if (hints.length) label.classList.add('contact-form-label-strong');
  const out = [label];
  if (hints.length) out.push(div('contact-form-hint', ...hints));
  return out;
}

function buildChoice(field) {
  const list = field.placeholderCell && field.placeholderCell.querySelector('ul');
  const wrap = div('contact-form-cats', ...field.labelNodes);
  if (list) {
    list.classList.add('contact-form-cat-list');
    const items = [...list.children];
    items.forEach((li, i) => {
      li.classList.add('contact-form-cat');
      li.classList.toggle('is-active', i === 0);
      li.addEventListener('click', () => {
        items.forEach((x) => x.classList.toggle('is-active', x === li));
      });
    });
    wrap.append(list);
  }
  return div('contact-form-group contact-form-spaced', wrap);
}

function buildForm(head, subheads, fields, uid) {
  const card = div('contact-form');
  const heading = head.find((n) => n.matches('h1, h2, h3, h4, h5, h6'));
  head.forEach((node) => {
    card.append(node === heading ? div('contact-form-heading', node) : div('contact-form-note', node));
  });
  subheads.forEach((nodes) => card.append(div('contact-form-subheading', ...nodes)));

  const form = document.createElement('form');
  form.method = 'post';
  form.action = '#';
  form.noValidate = true;
  form.dataset.submission = 'disabled';
  const status = el('p', 'contact-form-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  let group = null;
  let groupSize = 0;
  let groupWidth = '';
  fields.forEach((field) => {
    if (field.kind === 'subheading') {
      group = null;
      form.append(div('contact-form-subheading', ...field.nodes));
      return;
    }
    const id = `${uid}-${field.name}`;
    const { flags } = field.opts;
    if (field.type === 'submit') {
      group = null;
      const submit = document.createElement('input');
      submit.type = 'submit';
      submit.name = 'submit';
      submit.className = 'contact-form-submit';
      submit.value = field.labelNodes.map(text).join(' ') || 'submit';
      form.append(div('contact-form-actions', submit, status));
      return;
    }
    if (field.type === 'choice') {
      group = null;
      form.append(buildChoice(field));
      return;
    }
    const control = buildControl(field, id);
    const labelNodes = labelFor(field, id);
    control.setAttribute('aria-labelledby', labelNodes[0].id);
    let body = control;
    if (field.type === 'date') {
      body = div('contact-form-datepicker', div('contact-form-datepicker-input', control));
    } else if (field.type === 'file') {
      const btnText = text(field.placeholderCell) || 'Upload file';
      const btn = el('button', 'contact-form-upload-btn', btnText);
      btn.type = 'button';
      control.hidden = true;
      btn.addEventListener('click', () => control.click());
      body = div('contact-form-upload', btn, control, errorLine());
    }
    const parts = field.type === 'file' ? [...labelNodes, body] : [...labelNodes, body, errorLine()];

    const width = ['half', 'third'].find((w) => flags.has(w)) || '';
    if (!width) {
      group = null;
      const cls = flags.has('stack') ? 'contact-form-col' : 'contact-form-group contact-form-full';
      form.append(div(`${cls} contact-form-spaced`, ...parts));
      return;
    }
    const max = width === 'half' ? 2 : 3;
    if (!group || groupWidth !== width || groupSize >= max) {
      group = div('contact-form-group');
      if (flags.has('spaced')) group.classList.add('contact-form-spaced');
      groupSize = 0;
      groupWidth = width;
      form.append(group);
    }
    groupSize += 1;
    group.append(div(`contact-form-field contact-form-${width}`, ...parts));
  });
  if (!form.querySelector('.contact-form-actions')) form.append(div('contact-form-actions', status));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = STATUS_TEXT;
  });
  card.append(form);
  return card;
}

/* ---------- panels ---------- */

function buildOffices(offices, texts) {
  const list = el('ul', 'contact-offices-list');
  offices.forEach(({ cells }) => {
    const [name, address, phone] = cells;
    list.append(el(
      'li',
      'contact-office',
      div('contact-office-name', ...cellNodes(name)),
      div('contact-office-address', ...cellNodes(address)),
      div('contact-office-phone', ...cellNodes(phone)),
    ));
  });
  const root = div('contact-offices');
  if (offices.length) root.append(div('', list));
  if (texts.length) root.append(div('contact-offices-text', ...texts.flatMap((t) => t.cells.flatMap(cellNodes))));
  return root;
}

function buildPanel(rows, uid) {
  const firstField = rows.findIndex((r) => r.kind === 'field');
  if (firstField < 0) {
    return buildOffices(rows.filter((r) => r.kind === 'office'), rows.filter((r) => r.kind === 'text'));
  }
  const before = rows.slice(0, firstField).filter((r) => r.kind === 'text');
  let headAt = -1;
  before.forEach((r, i) => {
    if (r.cells[0] && r.cells[0].querySelector('h1, h2, h3, h4, h5, h6')) headAt = i;
  });
  const intro = headAt > 0 ? before.slice(0, headAt) : [];
  const head = headAt >= 0 ? before[headAt].cells.flatMap(cellNodes) : [];
  const subheads = before.slice(headAt + 1).map((r) => r.cells.flatMap(cellNodes));
  const fields = rows.slice(firstField).map((r, n) => {
    if (r.kind !== 'field') return { kind: 'subheading', nodes: r.cells.flatMap(cellNodes) };
    const labelNodes = cellNodes(r.cells[0]);
    return {
      kind: 'field',
      type: r.type,
      name: text(r.cells[3]) || `field-${n + 1}`,
      labelNodes,
      required: /\*\s*$/.test(labelNodes.map(text).join(' ')),
      placeholderCell: r.cells[1],
      opts: parseOptions(text(r.cells[4])),
    };
  });
  const card = buildForm(head, subheads, fields, uid);
  if (!intro.length) {
    card.classList.add('contact-form-business');
    return card;
  }
  const left = div(
    'contact-feedback-left',
    div('contact-feedback-intro', ...intro.flatMap((r) => r.cells.flatMap(cellNodes))),
    div('contact-feedback-policy'),
  );
  return div('contact-feedback', left, div('contact-feedback-right', card));
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

export default function decorate(block) {
  if (block.querySelector(':scope > .contact-tabs')) return; // EW9
  const { title, panels } = parse(block);
  const uid = `contact-${Math.random().toString(36).slice(2, 7)}`;

  const tablist = div('contact-tabs');
  tablist.setAttribute('role', 'tablist');
  const select = el('select', 'contact-select');
  select.name = 'tabfilter';
  select.title = 'Filter by';
  const content = div('contact-content');
  const tabs = [];
  const views = [];

  panels.forEach((p, i) => {
    const key = `${uid}-${i}`;
    const tab = el('a', 'contact-tab');
    tab.href = '#';
    tab.id = `tab-${key}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `panel-${key}`);
    if (p.pic) tab.append(div('contact-tab-icon', frame(p.pic)));
    tab.append(div('contact-tab-title', ...p.label));
    tablist.append(tab);
    tabs.push(tab);

    const opt = document.createElement('option');
    opt.value = slug(p.label.map(text).join(' '));
    opt.textContent = p.label.map(text).join(' ');
    select.append(opt);

    const view = div('contact-content-inner', buildPanel(p.rows, key));
    view.id = `panel-${key}`;
    view.setAttribute('role', 'tabpanel');
    view.setAttribute('aria-labelledby', tab.id);
    content.append(view);
    views.push(view);
  });

  const show = (i) => {
    tabs.forEach((t, n) => {
      t.classList.toggle('is-active', n === i);
      t.setAttribute('aria-selected', String(n === i));
    });
    views.forEach((v, n) => {
      v.hidden = n !== i;
    });
    select.selectedIndex = i;
  };
  tabs.forEach((t, n) => t.addEventListener('click', (e) => {
    e.preventDefault();
    show(n);
  }));
  select.addEventListener('change', () => show(select.selectedIndex));

  const out = [];
  if (title.length) out.push(div('contact-heading', ...title));
  out.push(tablist, div('contact-tabs-mobile', select), content);
  block.replaceChildren(...out);
  if (panels.length) show(0);
}
