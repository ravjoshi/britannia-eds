/**
 * partner-form — the distributor / supplier enquiry form (live ComapnyForm module): cream panel,
 * Tanker heading, "* Denotes mandatory fields" note, red section subheadings and two-up fields
 * (one column below 768px), red pill submit.
 *
 * Schema: stardust/eds-schema/distributor.json § partner-form.
 * Decode tier: reconstructive (field rows are a repeat group); authored label / heading / note /
 * subheading paragraphs are MOVED into wrappers (EW1/EW2), never rebuilt.
 *
 * regulated-pii (stardust/dynamic-features.md #8/#9): the UI is rebuilt, submission is DISABLED
 * until a secured endpoint + field mapping + retention are connected. Nothing leaves the page:
 * submit is prevented and the status line says no backend is connected.
 *
 * Authoring (rows, classified by content — never by index):
 *   head row (one cell): <h1> heading + note paragraph(s) ("* Denotes mandatory fields")
 *   subheading row (one cell): one paragraph per subheading (COMPANY INFORMATION …)
 *   field row (5 cells): label | placeholder (select: placeholder + <ul> of options) |
 *     type (text, number, email, tel, url, select, textarea, submit) | field name |
 *     limits ("maxlength 30", "min 1900, max 2025"; may be empty)
 *   A trailing "*" in the label marks a mandatory field (as on live).
 *   The submit row: label = the button value, type = submit.
 *
 * @ew-exempt config — field type, name and limits cells (cells 3–5) are never displayed
 * @ew-exempt derived — placeholder text, select options and the submit label are rendered as
 *   control attributes / <option>s (form controls cannot host the editor)
 */

const TYPES = ['text', 'number', 'email', 'tel', 'url', 'select', 'textarea', 'submit'];
const STATUS_TEXT = 'Submission is not available: no backend connected.';

function wrap(className, ...nodes) {
  const el = document.createElement('div');
  el.className = className;
  el.append(...nodes);
  return el;
}

// read-only: decisions and attribute values, never displayed authored copy (EW1)
const text = (el) => (el ? el.textContent.trim() : '');

function cellNodes(cell) {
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

function parseLimits(raw) {
  const out = {};
  raw.split(/[,;]/).forEach((part) => {
    const [, key, value] = part.trim().match(/^(maxlength|minlength|min|max)\s*[:=]?\s*(\d+)$/i) || [];
    if (key) out[key.toLowerCase()] = value;
  });
  return out;
}

function buildControl(field) {
  const {
    type, name, placeholderCell, limits,
  } = field;
  let control;
  if (type === 'select') {
    control = document.createElement('select');
    control.className = 'partner-form-select';
    const first = document.createElement('option');
    first.value = '';
    first.disabled = true;
    first.selected = true;
    first.textContent = text(placeholderCell?.querySelector('p')) || 'Select';
    control.append(first);
    placeholderCell?.querySelectorAll('li').forEach((li) => {
      const opt = document.createElement('option');
      opt.value = text(li);
      opt.textContent = text(li);
      control.append(opt);
    });
  } else if (type === 'textarea') {
    control = document.createElement('textarea');
    control.className = 'partner-form-textarea';
  } else {
    control = document.createElement('input');
    control.type = type;
  }
  if (type !== 'select') {
    const ph = text(placeholderCell);
    if (ph) control.placeholder = ph;
  }
  control.id = name;
  control.name = name;
  control.setAttribute('autocomplete', name);
  Object.entries(limits).forEach(([k, v]) => control.setAttribute(k, v));
  if (field.required) control.setAttribute('aria-required', 'true');
  return control;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .partner-form-heading, :scope > form')) return; // EW9

  const head = [];
  const items = []; // { kind: 'subheading', nodes } | { kind: 'field', ... }
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const type = text(cells[2]).toLowerCase();
    if (cells.length >= 3 && TYPES.includes(type)) {
      const labelNodes = cellNodes(cells[0]);
      items.push({
        kind: 'field',
        type,
        name: text(cells[3]) || `field-${items.length + 1}`,
        labelNodes,
        required: /\*\s*$/.test(labelNodes.map(text).join(' ')),
        placeholderCell: cells[1],
        limits: parseLimits(text(cells[4])),
      });
      return;
    }
    const nodes = cells.flatMap(cellNodes);
    if (nodes.some((n) => n.matches('h1, h2, h3, h4, h5, h6'))) head.push(...nodes);
    else if (nodes.length) items.push({ kind: 'subheading', nodes });
  });

  const out = [];
  let heading = null;
  head.forEach((node) => {
    if (!heading && node.matches('h1, h2, h3, h4, h5, h6')) {
      heading = node;
      out.push(wrap('partner-form-heading', node));
    } else {
      out.push(wrap('partner-form-note', node));
    }
  });

  // live hidden page-type marker (the heading word, e.g. "distributors")
  const pageType = document.createElement('input');
  pageType.type = 'hidden';
  pageType.id = 'pageType';
  pageType.name = 'pageType';
  pageType.value = text(heading).toLowerCase();
  out.push(pageType);

  const form = document.createElement('form');
  form.method = 'post';
  form.action = '#';
  form.noValidate = true;
  form.dataset.submission = 'disabled';

  const status = document.createElement('p');
  status.className = 'partner-form-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  let group = null;
  let fieldSeen = false;
  items.forEach((item) => {
    if (item.kind === 'subheading') {
      group = null;
      const sub = wrap('partner-form-subheading', ...item.nodes);
      if (fieldSeen) form.append(sub);
      else out.push(sub);
      return;
    }
    fieldSeen = true;
    if (item.type === 'submit') {
      group = null;
      const submit = document.createElement('input');
      submit.type = 'submit';
      submit.name = 'submit';
      submit.className = 'partner-form-submit';
      submit.value = item.labelNodes.map(text).join(' ') || 'submit';
      form.append(wrap('partner-form-actions', submit, status));
      return;
    }
    if (!group || group.children.length >= 2) {
      group = wrap('partner-form-group');
      form.append(group);
    }
    const labelId = `${item.name}-label`;
    const label = wrap('partner-form-label', ...item.labelNodes);
    label.id = labelId;
    const control = buildControl(item);
    control.setAttribute('aria-labelledby', labelId);
    const error = document.createElement('p');
    error.className = 'partner-form-error';
    group.append(wrap('partner-form-field', label, control, error));
  });
  if (!form.querySelector('.partner-form-actions')) {
    form.append(wrap('partner-form-actions', status));
  }
  out.push(form);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = STATUS_TEXT;
  });

  block.replaceChildren(...out);
}
