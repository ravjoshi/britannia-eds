/**
 * table — a data table inside a blog post body (Block Collection `table` model: one row per
 * table row, one cell per column; the first row is the header row).
 * Live: the CMS <figure class="table"> in BlogContentSection (bordered, 16px radius,
 * 28px semibold header row, 1px column rule).
 * Schema: stardust/eds-schema/blogs-is-cheese-gluten-free.json → sections[blog-body]
 * (the table's texts are body items 12–21). Decode tier: reconstructive (rows = units).
 *
 * The authored cell contents are MOVED into the table cells (EW1); never copied.
 * @variants block class: no-header (default: first row is the header); plain, docs (CSS only)
 */

export default async function decorate(block) {
  if (block.querySelector(':scope > table')) return; // EW9 re-entrant
  const table = document.createElement('table');
  const head = document.createElement('thead');
  const body = document.createElement('tbody');
  const noHeader = block.classList.contains('no-header');

  [...block.children].forEach((row, i) => {
    const tr = document.createElement('tr');
    const isHead = i === 0 && !noHeader;
    [...row.children].forEach((cell) => {
      const td = document.createElement(isHead ? 'th' : 'td');
      if (isHead) td.scope = 'col';
      td.append(...cell.childNodes);
      tr.append(td);
    });
    (isHead ? head : body).append(tr);
  });

  if (head.children.length) table.append(head);
  table.append(body);
  block.replaceChildren(table);
}
