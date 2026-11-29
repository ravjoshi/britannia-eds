# Learnings — britannia.co.in replica run

- verify.mjs requests folder-index archetypes with a trailing slash (`/about-us/`); the source 308s trailing-slash forms, so mirroring that in the redirects sheet is both source parity and what makes the check honest.
- verify.mjs only knows coverage pages: a listing continuation link to a `/fragments/…` document reads as broken. Author such config as a plain-text path the block reads, not as a visitor link.
- After pushing a block script, a Cloudflare variant keyed on the request `Origin` header can keep serving the old file (admin cache purge does not reach it, max-age 7200). A doc that depends on new block code must wait until a browser-style request (with `Origin`) sees it.
- EDS renders a `JSON-LD` metadata row server-side as `<script type="application/ld+json">`: the source's structured data can be carried verbatim without head.html or JS.
- The source soft-serves its home page (HTTP 200) for unknown paths, so "the source answers 200" proves nothing about a link target; use the captured page set and the Next.js route prefetches as evidence.
