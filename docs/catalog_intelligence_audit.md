# POWER FUEL — Store Catalog Intelligence & Customer Journey Audit

**Store:** `power-fuel-fwaujd1s.myshopify.com`  
**Theme:** Shopify Refresh `16.2.0` (with POWER FUEL Phases 1–7 local customizations)  
**Data Source:** Live local Shopify development preview (`http://127.0.0.1:9292`) via paginated `/en/products.json`, `/products.json`, `/en/collections.json`, `/collections.json`, and `/en/collections/<handle>/products.json`.  
**Scope & Limitations:** Read-only storefront extraction (no Admin API credentials required or accessed). Unpublished/draft products, real order/sales history, and Admin-only inventory counts are not exposed through public storefront JSON endpoints; all findings below reflect the **50 published products (90 variants)** and **9 published collections** accessible on the live storefront.

---

## 1. Executive Summary

POWER FUEL's published catalog is cleanly structured around **50 private-label (`POWER FUEL`) products** spanning **8 distinct sports nutrition & fitness categories** (`90` total variants, `100%` in stock, `100%` SKU coverage, `100%` bilingual EN/AR titles & descriptions, `0` products missing images, `0` orphan products).

However, the audit uncovered **five high-impact discovery and conversion gaps**:
1. **56% of the catalog (28 of 50 products)** resides in 4 active collections (`gym-accessories`, `training-equipment`, `sports-snacks`, `vitamins-minerals`) that are **not linked** in the Homepage Category Showcase or Footer Shop column.
2. **All 9 collections (`9/9`)** lack collection descriptions (`0` chars EN/AR) and custom collection banner images (`hasImage: false`), and Shopify's default `frontpage` (`"Home page"`, 1 product: `whey-chocolate`) remains published.
3. **Structured Supplement Metafields (`custom.*`)** are not yet populated in Shopify Admin, leaving `pf-product-details` hidden across all **28 consumable supplement & sports snack products**.
4. **Fragmented Single-Variant SKUs** split natural flavor/weight siblings (`whey-chocolate` vs `whey-vanilla`; `creatine-300` vs `creatine-500`; `casein` vs `micellar-casein-blend`) into separate product pages instead of unified variant pickers or linked sibling swatches.
5. **100% Permanent Discounting (`50/50` products have `compare_at_price > price`)** dilutes promotional urgency and leaves no baseline full-price anchor.

---

## 2. Catalog Inventory

- **Published Products:** `50` (English & Arabic `50/50`)
- **Total Variants:** `90` (`40` single-variant products, `10` multi-variant products)
- **Availability:** `90 / 90` variants available (`0` sold out)
- **Vendors:** `POWER FUEL` (`50 / 50`)
- **Price Range (SAR):** Min `25.00` (`hydration-tablets`, `massage-ball`) · Median `79.00` · Max `309.00` (multi-variant top tier; single-variant max `249.00` for `isolate`)
- **Variant Option Attributes Present:** `Weight` (`4`), `Flavor` (`4`), `Color` (`4`), `Pack Size` (`2`), `Size` (`1`), `Capacity` (`1`), `Resistance Level` (`1`), `Length` (`1`)

### Multi-Variant Products (`10` products, `50` variants)

| Handle | Title | Variants | Configured Options | Price Range (SAR) |
| :--- | :--- | :---: | :--- | :--- |
| `knee-sleeves-pair` | Knee Sleeves - Pair | 8 | Size (`S/M/L/XL`), Color (`Black/Gray`) | `79.00` |
| `clear-whey-protein` | Clear Whey Protein | 6 | Flavor (`Peach/Lemon/Berry`), Weight (`500 g/1 kg`) | `119.00 – 209.00` |
| `hydration-tablets` | Hydration Tablets | 6 | Flavor (`Orange/Lemon/Berry`), Pack Size (`10/20 Tablets`) | `25.00 – 43.00` |
| `insulated-stainless-steel-bottle` | Insulated Stainless Steel Bottle | 6 | Color (`Black/White/Olive`), Capacity (`500 ml/750 ml`) | `59.00 – 79.00` |
| `fabric-hip-resistance-band` | Fabric Hip Resistance Band | 6 | Resistance Level (`Light/Medium/Heavy`), Color (`Black/Purple`) | `35.00` |
| `protein-brownies` | Protein Brownies | 4 | Flavor (`Chocolate/Salted Caramel`), Pack Size (`6/12 Pack`) | `49.00 – 89.00` |
| `micellar-casein-blend` | Micellar Casein Blend | 4 | Flavor (`Chocolate/Vanilla`), Weight (`1 kg/2 kg`) | `179.00 – 309.00` |
| `massage-stick-roller` | Massage Stick Roller | 4 | Length (`40 cm/50 cm`), Color (`Black/Green`) | `39.00 – 54.00` |
| `weighted-training-vest` | Weighted Training Vest | 3 | Weight (`5 kg/10 kg/15 kg`) | `149.00 – 289.00` |
| `glutamine-powder` | Glutamine Powder | 3 | Weight (`250 g/500 g/1 kg`) | `59.00 – 139.00` |

---

## 3. Product Data Quality Report

| Metric | Observed Result | Status / Risk |
| :--- | :--- | :--- |
| Missing SKUs | `0 / 90` variants | **Strong** |
| Missing Product Images | `0 / 50` products (`45` multi-image, `5` single-image) | **Good** — 5 single-image products (`vitamin-d`, `protein-brownies`, `micellar-casein-blend`, `multivitamin`, `massage-ball`) lack secondary/label shots. |
| Empty Descriptions | `0 / 50` products | **Good** — 5 products have `< 100`-char descriptions (`fabric-hip-resistance-band` 52c, `massage-stick-roller` 58c, `knee-sleeves-pair` 67c, `weighted-training-vest` 69c, `insulated-stainless-steel-bottle` 72c). |
| Arabic Localization (Products) | `50 / 50` titles & `50 / 50` descriptions translated | **Strong** (Contrast with theme/menu settings which still need Translate & Adapt). |
| Compare-at Price Integrity | `50 / 50` valid (`compare_at_price > price`), `0` invalid | **Merchandising Risk** — 100% storewide discounting weakens perceived value of real promotions. |
| Supplement Metafields (`custom.*`) | Unpopulated on tested PDPs (`electrolytes`, `ab-wheel`, `weighted-training-vest`) | **Critical Gap** for all `28` consumable products (no structured Supplement Facts, Ingredients, Serving Size, Warnings, or Allergens). |
| Sizing Coverage | `gym-gloves` (`Training Gloves - Size L`) has only 1 fixed size | **Medium Gap** — shoppers needing S/M/XL have no option. |

---

## 4. Collection Structure Report

| Handle | English Title | Arabic Title | Products | Image | EN/AR Desc | Current Discovery Exposure |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| `gym-accessories` | Gym Accessories | ملحقات الجيم | **10** | None | Empty | **Not linked** on Homepage or Footer |
| `protein` | Protein & Mass Gainers | مكملات البروتين وزيادة الكتلة | **8** | None | Empty | Linked (Homepage + Footer) |
| `training-equipment` | Training Equipment | معدات التدريب | **8** | None | Empty | **Not linked** on Homepage or Footer |
| `creatine-amino-acids` | Creatine & Amino Acids | الكرياتين والأحماض الأمينية | **5** | None | Empty | Linked (Homepage + Footer) |
| `energy-hydration` | Energy & Hydration | الطاقة والترطيب | **5** | None | Empty | Linked (Homepage + Footer) |
| `sports-snacks` | Sports Snacks | وجبات رياضية خفيفة | **5** | None | Empty | **Not linked** on Homepage or Footer |
| `vitamins-minerals` | Vitamins, Minerals & Omega-3 | الفيتامينات والمعادن وأوميغا 3 | **5** | None | Empty | **Not linked** on Homepage or Footer |
| `recovery-mobility` | Recovery & Mobility | التعافي والحركة | **4** | None | Empty | Linked (Homepage + Footer) |
| `frontpage` | Home page | الصفحة الرئيسية | **1** (`whey-chocolate`) | None | Empty | Default Shopify collection; clutters `/collections` |

### Key Collection Findings
- **Zero Orphan Products:** Every product belongs to exactly 1 of the 8 real category collections (`whey-chocolate` is the only multi-collection item due to `frontpage`).
- **Missing Merchandising Layer:** `9/9` collections lack descriptions and dedicated collection images.
- **Unexposed Categories:** `gym-accessories` (largest collection, 10 items), `training-equipment` (8 items), `sports-snacks` (5 items), and `vitamins-minerals` (5 items) are invisible from Homepage Category Showcase and Footer Shop links.

---

## 5. Product Taxonomy

The 50 products naturally divide into **two parent divisions** with distinct PDP, compliance, and merchandising needs:

### Division A — Consumables: Sports Nutrition & Snacks (`28` products)
1. **Protein (`8`):** `whey-chocolate`, `whey-vanilla`, `isolate`, `clear-whey-protein`, `casein`, `micellar-casein-blend`, `plant-protein`, `mass-gainer`
2. **Creatine & Amino Acids (`5`):** `creatine-300`, `creatine-500`, `bcaa`, `eaa`, `glutamine-powder`
3. **Energy & Hydration (`5`):** `preworkout`, `caffeine-free`, `electrolytes`, `hydration-tablets`, `energy-gel`
4. **Vitamins & Minerals (`5`):** `multivitamin`, `vitamin-d`, `omega3`, `magnesium`, `zinc`
5. **Sports Snacks (`5`):** `protein-bars`, `protein-brownies`, `protein-cookies`, `protein-pancake`, `peanut-butter`

### Division B — Hardgoods: Training Equipment, Accessories & Recovery (`22` products)
6. **Gym Accessories (`10`):** `shaker`, `water-bottle`, `insulated-stainless-steel-bottle`, `gym-bag`, `gym-towel`, `gym-gloves`, `lifting-belt`, `lifting-straps`, `wrist-wraps`, `knee-sleeves-pair`
7. **Training Equipment (`8`):** `dumbbells-5`, `kettlebell-8`, `weighted-training-vest`, `bands`, `fabric-hip-resistance-band`, `ab-wheel`, `pushup-bars`, `jump-rope`
8. **Recovery & Mobility (`4`):** `foam-roller`, `massage-stick-roller`, `massage-ball`, `exercise-mat`

---

## 6. Product Relationship Matrix (Evidence-Based)

*All relationships below are strictly structural/editorial based on catalog attributes (not fabricated order co-occurrence or medical/performance claims).*

| Relationship Type | Source Product(s) | Recommended Target(s) | Evidence / Rationale | Confidence |
| :--- | :--- | :--- | :--- | :---: |
| **Direct Sibling / Alternative** | `whey-chocolate` ↔ `whey-vanilla` | Each other; `isolate`, `clear-whey-protein` | Same `Protein` type, identical 1 kg / SAR 199 format; `isolate` & `clear-whey-protein` are whey alternatives. | **High** |
| **Direct Sibling / Size Step-Up** | `creatine-300` ↔ `creatine-500` | Each other | Identical Creatine Monohydrate in 300 g (SAR 89) vs 500 g (SAR 129). | **High** |
| **Direct Alternative (Stimulant vs Non-Stim)** | `preworkout` ↔ `caffeine-free` | Each other | Both 300 g pre-workout powders; offers caffeine-free choice for evening training. | **High** |
| **Direct Alternative (Dairy vs Plant)** | `whey-chocolate` / `isolate` | `plant-protein` | Same `Protein` category; dairy-free alternative. | **High** |
| **Direct Alternative (Slow-Release Protein)** | `casein` ↔ `micellar-casein-blend` | Each other | Both casein proteins (`900 g` single vs `1 kg/2 kg` multi-flavor). | **High** |
| **Complementary (Powder + Mixing Vessel)** | Any powder (`whey-*`, `isolate`, `clear-whey-protein`, `creatine-*`, `bcaa`, `eaa`, `preworkout`, `electrolytes`) | `shaker` (SAR 29), `water-bottle` (SAR 39), `insulated-stainless-steel-bottle` (SAR 59–79) | Powders require a mixing bottle/shaker; low-friction add-on that helps reach the 300 SAR shipping tier. | **High** |
| **Complementary (Strength Lifting Gear)** | `lifting-belt` | `lifting-straps`, `wrist-wraps`, `knee-sleeves-pair`, `gym-gloves` | Same `Gym Accessories` lifting-support workflow. | **High** |
| **Complementary (Home Workout Kit)** | `dumbbells-5`, `kettlebell-8`, `ab-wheel`, `pushup-bars` | `exercise-mat`, `bands`, `jump-rope`, `foam-roller` | Same home-training & floor-exercise workflow (`exercise-mat` protects floor for `ab-wheel`/`pushup-bars`). | **Medium** |
| **Complementary (Endurance / Hydration)** | `energy-gel` | `hydration-tablets`, `electrolytes`, `water-bottle` | Same `Energy & Hydration` category; portable hydration pairing. | **Medium** |
| **Do NOT Auto-Pair Without Evidence** | `preworkout` + `energy-gel` or stacking multiple `Vitamins & Minerals` (`multivitamin` + `vitamin-d` + `zinc` + `magnesium`) | Avoid automatic "stack" bundles | Potential overlapping stimulants or overlapping micronutrient dosages without verified label/serving data. | **High (Safety)** |

---

## 7. Customer Journey Analysis

### Journey A — New Customer (Homepage → Category → Collection → Product → Cart → Checkout)
- **Friction Observed:** Homepage Category Showcase only displays 4 collections (`creatine-amino-acids`, `energy-hydration`, `protein`, `recovery-mobility`), hiding `gym-accessories`, `training-equipment`, `sports-snacks`, and `vitamins-minerals`. Header nav only has `Home`, `Catalog`, `Contact` (no category dropdown/mega-menu).
- **Drop-Off Risk:** High — shoppers looking for gym gear, snacks, or vitamins must browse `/collections/all` (3 pages of 50 mixed items).

### Journey B — Specific Supplement Search (Search → Product → Variant → Cart)
- **Friction Observed:** Searching `"whey"` or `"creatine"` returns separate cards for `whey-chocolate` / `whey-vanilla` and `creatine-300` / `creatine-500`. On the PDP, consumable products currently lack structured Supplement Facts, Ingredients, Serving Size, and Allergen info (`pf-product-details` is hidden because metafields are empty).
- **Drop-Off Risk:** High — supplement buyers expect nutrition labels and allergens before purchasing.

### Journey C — Product Discovery (Product → Related / Complementary → Cart)
- **Friction Observed:** `templates/product.json` uses native `related-products` (Shopify automatic recommendations), which can show generic same-category items rather than high-relevance complementary items (e.g., `shaker` on `whey-chocolate`, or `exercise-mat` on `ab-wheel`). No `complementary` block is configured in `main-product` yet.
- **Drop-Off Risk:** Medium — missed AOV lift toward the 300 SAR free-shipping tier.

### Journey D — Returning Customer (Collection → Product → Cart)
- **Friction Observed:** `0` sold-out items today, but `gym-gloves` is locked to `Size L` only, and 5 multi-variant hardgoods (`weighted-training-vest`, `knee-sleeves-pair`, `insulated-stainless-steel-bottle`, `fabric-hip-resistance-band`, `massage-stick-roller`) have very short 1-sentence descriptions (`52–72` chars) lacking dimensions/materials/sizing guides.

---

## 8. Product Page Recommendations (Product-Type-to-Content Matrix)

Not every product needs the same PDP sections. `pf-product-details` already hides empty metafields automatically; populate metafields by division:

| PDP Section / Metafield | Protein, Creatine, Energy, Vitamins (`23`) | Sports Snacks (`5`) | Training Equipment & Gym Accessories (`18`) | Recovery & Mobility (`4`) |
| :--- | :---: | :---: | :---: | :---: |
| `custom.supplement_facts` (Rich Text) | **Required** | **Required** (Nutrition Facts) | Omit | Omit |
| `custom.ingredients` (Multi-line) | **Required** | **Required** | Omit | Omit |
| `custom.allergen_info` (Single-line) | **Required** (Dairy/Soy/Gluten) | **Required** (Nuts/Dairy/Gluten) | Omit | Omit |
| `custom.serving_size` & `custom.servings_per_container` | **Required** | **Required** | Omit | Omit |
| `custom.directions` & `custom.warnings` | **Required** | Recommended | Optional (Care/Usage) | Optional (Usage) |
| `custom.flavor` & `custom.product_form` | **Required** | **Required** | Omit | Omit |
| `custom.benefits` / Product Specs (Materials, Dimensions, Size Chart) | Informational highlights | Informational highlights | **Required** (Dimensions, Material, Weight/Size guide) | **Required** (Dimensions, Density, Material) |

---

## 9. Collection Page Recommendations

- **Collection Introductions:** Add concise 1–2 sentence EN & AR descriptions + custom collection images to all 8 active collections (and unpublish/hide `frontpage` from `/collections`).
- **Catalog-Backed Filtering Attributes (Shopify Search & Discovery):**
  - **All Collections:** `Availability`, `Price` (SAR `25–309`), `Product type` (on `/collections/all`).
  - **Consumables (`protein`, `energy-hydration`, `sports-snacks`, `creatine-amino-acids`):** `Flavor`, `Weight`, `Pack Size` (plus `custom.product_form` once populated).
  - **Hardgoods (`gym-accessories`, `training-equipment`, `recovery-mobility`):** `Size`, `Color`, `Weight`, `Resistance Level`, `Capacity`, `Length`.
- **Sorting:** Preserve native Shopify sorting (Featured, Price low-to-high, Price high-to-low, Alphabetical, Newest).

---

## 10. Product Discovery & Cross-Selling Recommendations

*Note: No real order history is available; do not label recommendations "Frequently Bought Together" or "Best Sellers" until verified order data exists.*

1. **Enable Native Shopify `complementary` Block in `main-product` (Shopify Search & Discovery app):** Curate editorial pairings (e.g., Powder → `shaker` / `insulated-stainless-steel-bottle`; `ab-wheel` / `pushup-bars` → `exercise-mat`; `lifting-belt` → `lifting-straps` / `wrist-wraps`) labeled neutrally as *"Pairs Well With"* / *"منتجات مكملة"*.
2. **Header Mega-Menu & Expanded Category Showcase:** Surface all **8 active collections** (grouped cleanly under **Sports Nutrition** [5] and **Equipment & Gear** [3]) in the header navigation, Homepage Category Showcase, and Footer.
3. **Cart Drawer Cross-Sell:** Consider configuring `settings.cart_drawer_collection` or lightweight low-ticket accessories (`shaker` SAR 29, `hydration-tablets` SAR 25, `gym-towel` SAR 29) only after verifying real shipping rules.

---

## 11. Prioritized Improvement Roadmap

| Priority | Action Item | Supporting Evidence | Expected Benefit | Complexity |
| :---: | :--- | :--- | :--- | :---: |
| **P0** | **Expose all 8 active collections in Header Nav, Homepage Category Showcase & Footer** | `28/50` products (`56%`) in `gym-accessories`, `training-equipment`, `sports-snacks`, `vitamins-minerals` are currently unlinked. | Immediate discovery of entire catalog; eliminates dead-end browsing. | **Low** (Admin Navigation + `index.json` / `footer-group.json`) |
| **P0** | **Populate `custom.*` Supplement & Allergen Metafields for all 28 consumables** | `pf-product-details` is built and ready, but hidden on all 28 supplement/snack PDPs due to empty metafields. | Major trust & conversion lift; critical safety transparency for allergens/warnings. | **Medium** (Admin data entry) |
| **P0** | **Configure Shopify Shipping Profile for 300 SAR Free Shipping + Publish Legal Policies** | Cart Drawer shows 300 SAR progress bar; only Privacy Policy is currently published (`Terms`, `Refund`, `Shipping` missing). | Ensures checkout matches storefront promise and legal readiness. | **Low** (Shopify Admin) |
| **P1** | **Add EN/AR descriptions & images to all 8 collections; unpublish `frontpage`** | `9/9` collections have `0`-char descriptions and `hasImage: false`; `frontpage` has 1 duplicate item. | Stronger SEO, cleaner `/collections` index, richer Category Showcase. | **Low** (Shopify Admin) |
| **P1** | **Expand descriptions & add 2nd+ images for the 5 thin-content / 5 single-image SKUs** | 5 multi-variant hardgoods have `52–72`-char descriptions; 5 SKUs (`vitamin-d`, `multivitamin`, `protein-brownies`, `micellar-casein-blend`, `massage-ball`) have 1 image. | Reduces sizing/material uncertainty and increases PDP conversion. | **Low–Medium** (Admin content) |
| **P1** | **Consolidate or cross-link fragmented sibling SKUs** | `whey-chocolate`/`whey-vanilla`, `creatine-300`/`creatine-500`, and single-size `gym-gloves` (`Size L`). | Faster flavor/weight comparison and fewer abandoned searches. | **Medium** (Admin / Search & Discovery) |
| **P2** | **Configure Search & Discovery Facets & Editorial Complementary Pairings** | 8 real option dimensions (`Flavor`, `Weight`, `Size`, `Color`, `Resistance Level`, etc.) already exist on variants. | Higher AOV via relevant pairings (`shaker`, `exercise-mat`, `lifting-straps`) and faster filtering. | **Low–Medium** (Search & Discovery app) |
| **P2** | **Review 100% storewide `compare_at_price` discounting strategy** | `50/50` products are simultaneously marked on sale. | Restores genuine promotional impact when running real campaigns. | **Low** (Merchandising decision) |
| **P3** | **Translate theme/menu English strings via Shopify Translate & Adapt** | Product catalog is `100%` bilingual (`50/50` AR), while header/footer/homepage section settings remain English on `/`. | Seamless native Arabic storefront experience. | **Low** (Translate & Adapt app) |

### Recommended Implementation Sequence
1. **Admin Data & Policies (P0):** Publish Shipping/Refund/Terms policies, configure 300 SAR free-shipping rate in Shopify Shipping, unpublish `frontpage`, and populate `custom.*` supplement metafields on top consumables.
2. **Navigation & Collection Merchandising (P0–P1):** Add all 8 collections to Header mega-menu, Homepage Category Showcase, and Footer; add collection images/descriptions.
3. **Catalog & Discovery Optimization (P1–P2):** Enrich the 5 short-description hardgoods & 5 single-image SKUs, configure Search & Discovery option filters and complementary pairings, and localize theme section settings in Translate & Adapt.
