#!/usr/bin/env node
/* eslint-disable no-console */
/**
 * stardust/rollout/product-content.mjs — writes the DA content document of one product page
 * (/product/<slug>) in the product content model (blocks pdp-banner, pdp-range, pdp-tales,
 * pdp-related — see stardust/eds-conversion-log.md § product) from the captured source page's
 * CMS payload (__NEXT_DATA__ `products`) and rendered DOM (related brand cards).
 *
 * Usage:
 *   node stardust/rollout/product-content.mjs --page stardust/current/pages/product-<slug>.html \
 *        --out content/product/<slug>.html --urls <file> [--category <category>] [--banner-mp4 <file.mp4>]
 *   --urls   writes the media.britannia.co.in URLs the document references (one per line):
 *            download them into one folder and upload it with
 *            da-media-upload.mjs --scope product (the document already points at media/product/).
 *   --banner-mp4  author the banner as a video link to /media/product/<file.mp4> instead of the CMS
 *            media (e.g. a 37 MB animated GIF re-encoded with ffmpeg; upload the mp4 yourself);
 *            the block gets the `framed` variant (the still's 1296:660 / min-height 220 frame).
 * Writes the content file and the URL list; prints a one-line summary.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d = null) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const pagePath = opt('--page');
const outPath = opt('--out');
const urlsPath = opt('--urls');
if (!pagePath || !outPath) {
  console.error('usage: --page <captured.html> --out <content.html> [--urls <file>] [--category <c>]');
  process.exit(2);
}

const MEDIA = 'https://content.da.live/aemcoder/ca56cd07/media/product/';
const html = readFileSync(pagePath, 'utf8');
const next = JSON.parse(html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]);
const pp = next.props.pageProps;
const product = JSON.parse(pp.products).data[0].attributes;
const urls = new Set();

const dec = (s) => String(s ?? '').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const junkAlt = (a) => !a || /\.(png|jpe?g|webp|svg)$/i.test(a.trim()) || /^screenshot/i.test(a.trim());
const alt = (a) => (junkAlt(a) ? '' : a);
/** the rendition to rehost: Strapi `large` (1000w) for big originals, `small` for icons */
function pick(att, { icon = false } = {}) {
  const f = att.formats || {};
  if (icon && f.small) return f.small.url;
  if (!icon && att.width > 1500 && f.large) return f.large.url;
  return att.url;
}
function image(att, altText, opts) {
  if (!att) return '';
  const src = pick(att, opts);
  urls.add(src);
  return `<img src="${MEDIA}${src.split('/').pop()}" alt="${esc(altText)}">`;
}
/** CMS rich text → p/strong/em/a only (spans and inline styles dropped, as DA would) */
function rich(htmlText) {
  return String(htmlText || '')
    .replace(/<\/?span[^>]*>/gi, '')
    .replace(/<(\/?)(b)>/gi, '<$1strong>')
    .replace(/<(\/?)(i)>/gi, '<$1em>')
    .replace(/\s(style|class)="[^"]*"/gi, '')
    .trim();
}
const webName = (file) => file.replace(/_/g, '-').toLowerCase();

// ---------- pdp-banner ----------
const banner = [];
const media0 = product.Image?.data?.[0]?.attributes;
const bannerMp4 = opt('--banner-mp4');
if (bannerMp4) {
  // an animated GIF too big for the media bus, re-encoded to mp4 by the caller (cropped to the
  // live 1296:660 frame); the caller uploads the file itself — it is not in the URL list
  const path = `/media/product/${bannerMp4}`;
  banner.push(`<div><div><p><a href="${path}">${path}</a></p></div></div>`);
} else if (media0 && /video\//.test(media0.mime || '')) {
  urls.add(media0.url);
  const path = `/media/product/${webName(media0.url.split('/').pop())}`;
  banner.push(`<div><div><p><a href="${path}">${path}</a></p></div></div>`);
} else if (media0) {
  banner.push(`<div><div><p>${image(media0, media0.alternativeText)}</p></div></div>`);
}
banner.push(`<div><div><h1>${esc(product.Name)}</h1>${product.SubTitle ? `<h2>${esc(product.SubTitle).replace(/\s*\n\s*/g, ' ')}</h2>` : ''}${rich(product.Description)}</div></div>`);
const social = (product.socialLinks || []).map((s) => `<li>${image(s.image?.data?.attributes, s.text)}<a href="${esc(s.url.trim())}">${esc(s.text)}</a></li>`);
if (social.length) banner.push(`<div><div><ul>${social.join('')}</ul></div></div>`);

// ---------- pdp-range ----------
const range = ['<div><div><p>PRODUCT HIGHLIGHTS</p></div><div><p>SHOP ONLINE</p></div></div>'];
const brandOf = (o) => o.Brand || product.Name;
// live orders the variants by the CMS `order` field (stable; no order = 0)
const variants = [...(product.product_options?.data || [])]
  .sort((a, b) => (a.attributes.order ?? 0) - (b.attributes.order ?? 0));
variants.forEach(({ attributes: o }) => {
  const brand = brandOf(o);
  const short = o.Name.startsWith(brand) ? o.Name.slice(brand.length).trim() : o.Name;
  const imgs = o.Images?.data || [];
  const tab = `<p>${image(o.ThumbImage?.data?.attributes, imgs[0]?.attributes?.alternativeText || '')}</p><p>${esc(brand)}</p><p>${esc(short)}</p>`;
  const pics = imgs.map((im) => `<p>${image(im.attributes, alt(im.attributes.alternativeText))}</p>`).join('');
  const nutrients = (o.Nutrients || []).map((n) => `<li>${image(n.Image?.data?.attributes, '', { icon: true })}${esc(n.Name)}</li>`).join('');
  const shop = (o.MarketPlace || []).map((m) => `<li>${image(m.image?.data?.attributes, '', { icon: true })}<a href="${esc(m.url.trim())}">${esc(m.text)}</a></li>`).join('');
  range.push(`<div><div>${tab}</div><div><h3>${esc(o.Name)}</h3>${pics}${rich(o.Description)}${nutrients ? `<ul>${nutrients}</ul>` : ''}${shop ? `<ul>${shop}</ul>` : ''}</div></div>`);
});

// ---------- pdp-tales ----------
const tales = (product.BrandCampaigns || []).map((c) => {
  const att = c.image?.data?.attributes;
  const video = (c.videoUrl || '').trim();
  const link = video ? `<p><a href="${esc(video)}">${esc(video)}</a></p>` : '';
  return `<div><div><p>${image(att, alt(att?.alternativeText))}</p></div><div><p>${esc(c.text.trim())}</p>${link}</div></div>`;
});

// ---------- pdp-related (rendered DOM: name, pack image, link) ----------
const related = [];
const relStart = html.indexOf('RelatedBrand_related-brands');
if (relStart >= 0) {
  const seg = html.slice(relStart).split(/Footer_footer/)[0];
  seg.split(/class="[^"]*RelatedBrand_brand-item[^"]*"/).slice(1).forEach((chunk) => {
    const name = (chunk.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1];
    const img = chunk.match(/<img alt="([^"]*)" src="\/_next\/image\?url=([^&"]+)/);
    const href = (chunk.match(/<a [^>]*href="([^"]+)"/) || [])[1];
    if (!name) return;
    const label = dec(name.replace(/<[^>]+>/g, '').trim());
    // the link keeps the live anchor label (else its title, else the brand name)
    const aText = dec(((chunk.match(/<a [^>]*>([\s\S]*?)<\/a>/) || [])[1] || '').replace(/<[^>]+>/g, '').trim());
    const aTitle = dec((chunk.match(/<a [^>]*title="([^"]*)"/) || [])[1] || '');
    const linkLabel = aText || aTitle || label;
    let pic = '';
    if (img) {
      const src = decodeURIComponent(img[2]);
      urls.add(src);
      pic = `<p><img src="${MEDIA}${src.split('/').pop()}" alt="${esc(dec(img[1]))}"></p>`;
    }
    related.push(`<div><div>${pic}</div><div><h3>${esc(label)}</h3>${href ? `<p><a href="${esc(href)}">${esc(linkLabel)}</a></p>` : ''}</div></div>`);
  });
}

// ---------- page ----------
const meta = product.metadata || {};
const mainOpt = (pp.allProducts?.data || []).find((p) => p.attributes.Slug === product.Slug)?.attributes;
const category = opt('--category') || (mainOpt?.categories?.data?.[0]?.attributes?.Name || '').toLowerCase().replace(/\s+/g, '-');
const metaImg = mainOpt?.mainProductOption?.data?.attributes?.ThumbImage?.data?.attributes;
const relHead = (() => {
  const seg = relStart >= 0 ? html.slice(relStart, relStart + 2000) : '';
  return {
    h: dec(((seg.match(/RelatedBrand_heading[^>]*>([\s\S]*?)<\/h\d>/) || [])[1] || 'More Goodness for You').replace(/<!--[\s\S]*?-->|<[^>]+>/g, '').trim()),
    sub: dec(((seg.match(/RelatedBrand_subheading[^>]*>([\s\S]*?)<\/p>/) || [])[1] || 'Related Brands').replace(/<!--[\s\S]*?-->|<[^>]+>/g, '').trim()),
  };
})();
const textOf = (re) => { const m = html.match(re); return m ? dec(m[1].replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '').trim()) : ''; };
const talesHead = textOf(/BrandCampaigns_brand-heading[^>]*>([\s\S]*?)<\/h\d>/) || `${product.Name} - Tales`;
// single-variant pages have no tab header and no "Explore the range" title on live → no heading
const rangeHead = textOf(/Tab_tabs-title[^>]*>([\s\S]*?)<\/h\d>/);

const sections = [
  // framed: a video standing in for a live next/image still keeps the still's frame
  `<div><div class="pdp-banner${bannerMp4 ? ' framed' : ''}">${banner.join('')}</div></div>`,
  range.length > 1 ? `<div>${rangeHead ? `<h2>${esc(rangeHead)}</h2>` : ''}<div class="pdp-range">${range.join('')}</div></div>` : '',
  tales.length ? `<div><h2>${esc(talesHead)}</h2><div class="pdp-tales">${tales.join('')}</div></div>` : '',
  related.length ? `<div><h2>${esc(relHead.h)}</h2><p>${esc(relHead.sub)}</p><div class="pdp-related">${related.join('')}</div></div>` : '',
  `<div><div class="metadata">${[
    ['Title', esc(meta.metaTitle || product.Name)],
    ['Description', esc(meta.metaDescription || '')],
    metaImg ? ['Image', `<img src="${MEDIA}${metaImg.url.split('/').pop()}" alt="${esc(alt(metaImg.alternativeText))}">`] : null,
    category ? ['product-category', esc(category)] : null,
  ].filter(Boolean).map(([k, v]) => `<div><div>${k}</div><div>${v}</div></div>`).join('')}</div></div>`,
].filter(Boolean);
if (metaImg) urls.add(metaImg.url);

const doc = `<body>\n  <header></header>\n  <main>\n    ${sections.join('\n    ')}\n  </main>\n  <footer></footer>\n</body>\n`;
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, doc);
if (urlsPath) writeFileSync(urlsPath, `${[...urls].join('\n')}\n`);
console.log(`product-content: ${outPath} — ${variants.length} variants, ${tales.length} tales, ${related.length} related, ${urls.size} media URLs`);
