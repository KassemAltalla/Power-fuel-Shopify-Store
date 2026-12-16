# POWER FUEL — Product Trust Box & Product FAQ QA Report

**Date:** 2026-12-17  
**Project Root:** `C:\Users\Kassem\Desktop\theme__power-fuel`  
**Base Theme:** Shopify Refresh `16.2.0`  
**Preview Environment:** `http://127.0.0.1:9292` (unpublished development theme `169893822629`)

---

## 1. Files Created & Modified

Backups of all modified files were saved prior to editing at:  
`C:\Users\Kassem\.gemini\antigravity\brain\689d0fd1-08a8-4942-a4b3-7e25b66c589f\scratch\pdp-trust-faq-backup\`

### Created Files (6)
1. `assets/icon-shield-check.svg` — Native-style stroke SVG icon for checkout security.
2. `assets/icon-clipboard-list.svg` — Native-style stroke SVG icon for clear product information.
3. `assets/icon-headset.svg` — Native-style stroke SVG icon for support assistance.
4. `snippets/pf-product-trust-box.liquid` — Modular Trust Box renderer consuming `pf_trust_box` + repeatable `pf_trust_item` blocks in merchant-defined order with locale-aware AR/EN defaults.
5. `sections/pf-product-faq.liquid` — Dedicated reusable Product FAQ section with accessible `<pf-faq-accordion>` custom element, keyboard navigation, and 5 locale-aware AR/EN default Q&As.
6. `assets/pf-product-faq.css` — Dedicated stylesheet for the Product FAQ section.

### Modified Files (3)
1. `sections/main-product.liquid` — Added `pf_trust_box` (`limit: 1`) and repeatable `pf_trust_item` (`limit: 6`) blocks and rendering hook while preserving all native Refresh blocks and Product JSON-LD.
2. `assets/pf-product.css` — Added Section 7 (`.pf-trust-box`) scoped styles using POWER FUEL design tokens, logical RTL/LTR properties, and 44px link touch targets.
3. `templates/product.json` — Placed `pf_trust_box` + 3 pre-configured `pf_trust_item` blocks immediately below `buy_buttons`, and placed `pf-product-faq` with 5 pre-configured `faq_item` blocks after `pf-product-details` and before `related-products`.

---

## 2. Merchant Customization & Bilingual Workflow

### Product Trust Box (Theme Editor → Product Page → Product Information)
- **Container block (`PF Trust Box`)**: Enable/disable toggle, show/hide heading, custom heading override, layout (`stacked` / `compact`), max items (`1–6`), background/border/text/description/icon colors, border radius, internal padding, top & bottom spacing.
- **Repeatable item blocks (`PF Trust Item`, up to 6)**: Show/hide toggle, bilingual default preset (`1–3` or custom), 9 vetted SVG icons (`shield-check`, `lock`, `clipboard-list`, `headset`, `checkmark`, `info`, `star`, `box`, `chat-bubble`, or `none`), custom title, custom description, optional link label & URL (with `>= 44px` touch target). Drag blocks in Theme Editor to reorder.
- **Security Note:** Raw custom SVG HTML input was intentionally omitted in favor of the 9 vetted native SVG icons to maintain design consistency and avoid XSS/markup risks.

### Product FAQ (`PF Product FAQ` section)
- **Section settings**: Show/hide heading, custom heading, optional description, open first item by default, allow multiple open items, content max width (`640–1280px`), item border radius, vertical item spacing, background/heading/question/answer/divider/icon colors, desktop & mobile padding.
- **Repeatable `FAQ Item` blocks (up to 20)**: Show/hide toggle, bilingual default preset (`1–5` or custom), question (`text`), answer (`richtext`). Drag to reorder, add, edit, or delete in Theme Editor.

### Bilingual Localization & Translate & Adapt
- **Default content** automatically renders in **Arabic** on Arabic locales (`/products/...`) and **English** on English locales (`/en/products/...`) without mixing languages.
- **Custom merchant-entered overrides** (when a merchant types custom text into a heading, trust item, or FAQ block) should be translated between Arabic and English using Shopify's **Translate & Adapt** app (**Shopify Admin → Apps → Translate & Adapt → Online Store → Themes → Product template**).

### Structured Data Decision
- Native Refresh `Product` JSON-LD is preserved unchanged.
- No `FAQPage` JSON-LD was added, as Google restricts FAQ rich results to authoritative government/health domains and Task 4 specifies keeping the FAQ as accessible visible content without adding ineligible or duplicate schema.

---

## 3. Technical Validation Results

| Check | Status | Details |
|---|---|---|
| **Schema JSON & Platform Limits** | **PASS** | `main-product.liquid` & `pf-product-faq.liquid` valid JSON; 0 duplicate IDs; names `<= 25` chars; headers `<= 50` chars; ranges `<= 101` steps; settings `<= 40`. |
| **`templates/product.json` Compatibility** | **PASS** | All 5 sections (`main`, `pf-product-details`, `pf-product-faq`, `related-products`, `disclosures`) and all blocks validated against schemas. |
| **CSS Parsing (`css-tree`)** | **PASS** | `assets/pf-product.css` (`0` errors) and `assets/pf-product-faq.css` (`0` errors). |
| **Locale Parity (`en.default.json` vs `ar.json`)** | **PASS** | `387` EN / `387` AR keys (`0` missing, `0` extra). |
| **Shopify Theme Check (CLI `5.2.6`)** | **PASS** | **35,008 errors, 39 warnings** total vs baseline **35,008 errors, 40 warnings**. **0 new errors and 0 new warnings** in all created/modified files. *(Initial `LiquidSyntaxError` on parenthesized `if` condition in `pf-product-faq.liquid` was caught and fixed before re-running Theme Check.)* |

---

## 4. Live Browser Visual & Interactive QA Results

**Tested URLs:**
- Arabic RTL (default store locale): `http://127.0.0.1:9292/products/bcaa`
- English LTR: `http://127.0.0.1:9292/en/products/bcaa` and `http://127.0.0.1:9292/en/products/glutamine-powder`

| Viewport | EN LTR | AR RTL | Notes |
|---|---|---|---|
| `1440×900` | **PASS** | **PASS** | Trust Box below Add to Cart; FAQ before Related Products; zero overflow |
| `1280×800` | **PASS** | **PASS** | Clean spacing, typography, and alignment in both directions |
| `768×1024` | **PASS** | **PASS** | Clean responsive stacking and readable line lengths |
| `390×844` | **PASS** | **PASS** | Full-width controls, 44px+ touch targets, zero overflow |
| `375×812` | **PASS** | **PASS** | Compact mobile layout, zero clipping or horizontal overflow |

### Interactive & Regression Verification
- **Product Trust Box**: Verified immediately below Add to Cart / Buy Now with subordinate visual weight; exact Arabic & English headings and 3 items rendered per locale with green accent icons (`shield-check`, `clipboard-list`, `headset`).
- **Product FAQ Accordion**: Verified Item 1 open by default (`aria-expanded="true"`), clicking Item 2 opens Item 2 and collapses Item 1 (single-open mode), and `ArrowDown` / `ArrowUp` move keyboard focus cleanly between FAQ triggers in both AR and EN.
- **PDP Regressions**: Multi-variant selection (`glutamine-powder` `250 g` → `500 g`) updated SKU (`PF-GLU-001` → `PF-GLU-002`), price (`59.00 SR` → `99.00 SR`), and URL param cleanly; quantity `+`/`-` and Add to Cart → Cart Drawer worked cleanly (no orders submitted).
- **Images & Console**: Zero broken images; zero theme/JS console errors. *(Pre-existing Shopify built-in `shopify-account` menu fallback warning noted in console, unrelated to theme code.)*
