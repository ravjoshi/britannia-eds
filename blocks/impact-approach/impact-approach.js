/**
 * impact-approach — "Our approach" (live RichTextContainer_pillars + our-approach-heading): centred
 * display title over the vision copy, between the two leaf decorations (>= 768px).
 * Section schema: stardust/eds-schema/impact.json § impact-approach (heading, body).
 * Decode tier: template-slotted — authored nodes are MOVED into empty role slots.
 *
 * Authoring (one cell): the <h2> title and the copy paragraph(s) / lists.
 */

function div(className, ...children) {
  const node = document.createElement('div');
  node.className = className;
  node.append(...children);
  return node;
}

export default function decorate(block) {
  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  const heading = nodes.find((n) => n.matches('h1, h2, h3, h4, h5, h6'));
  const rest = nodes.filter((n) => n !== heading);
  const head = div('impact-approach-heading');
  if (heading) head.append(div('impact-approach-title', heading));
  if (rest.length) head.append(div('impact-approach-sub', ...rest));
  block.replaceChildren(div('impact-approach-container', head));
}
