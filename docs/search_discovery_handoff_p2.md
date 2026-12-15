# POWER FUEL — Phase P2: Search, Facets & Complementary Recommendations Handoff

> **Status:** Local theme rendering & CSS support complete (`templates/product.json`, `assets/pf-collection.css`, `assets/pf-product.css`). Native Shopify filtering (`snippets/facets.liquid`, `assets/facets.js`) and native complementary recommendations (`intent=complementary`) are preserved untouched.  
> **Important:** Actual filter facets and complementary pairings become active on the storefront **only after** you configure them in Shopify Admin's **Search & Discovery** app.

---

## 1. Catalog-Backed Facet Readiness Matrix

All 8 option dimensions below were verified directly from the live 50-product catalog (`90` variants).

| Scope / Collection(s) | Recommended Filters (Shopify Search & Discovery) | Catalog Evidence / Notes |
| :--- | :--- | :--- |
| **All Collections** | `Availability`, `Price` | Supported across all `50/50` products (`SAR 25 – 309`). |
| **`/collections/all`** | `Product type` | Cleanly segments all `8` real product types (`Gym Accessories`, `Protein`, `Training Equipment`, `Creatine & Amino Acids`, `Energy & Hydration`, `Sports Snacks`, `Vitamins & Minerals`, `Recovery & Mobility`). |
| **Consumables** (`protein`, `creatine-amino-acids`, `energy-hydration`, `sports-snacks`, `vitamins-minerals`) | `Flavor`, `Weight`, `Pack Size` | Backed by `clear-whey-protein`, `micellar-casein-blend`, `hydration-tablets`, `protein-brownies`, `glutamine-powder`. *(Add `custom.product_form` after metafields are populated.)* |
| **Hardgoods** (`gym-accessories`, `training-equipment`, `recovery-mobility`) | `Size`, `Color`, `Weight`, `Resistance Level`, `Capacity`, `Length` | Backed by `knee-sleeves-pair`, `insulated-stainless-steel-bottle`, `weighted-training-vest`, `fabric-hip-resistance-band`, `massage-stick-roller`. |

### Exact Shopify Admin Steps — Filters
1. Open **Shopify Admin → Apps → Search & Discovery → Filters**.
2. Click **Add filter** and enable:
   - `Availability` (native)
   - `Price` (native)
   - `Product type` (native)
   - Product options: `Flavor`, `Weight`, `Pack Size`, `Size`, `Color`, `Capacity`, `Resistance Level`, `Length`.
3. Reorder filters so `Availability`, `Price`, `Product type`, `Flavor`, and `Weight` appear first.
4. Click **Save**. Shopify automatically shows only filters that have matching values on each collection page.

---

## 2. Editorial Complementary Product Mapping

The native Refresh `complementary` block is now wired into [templates/product.json](file:///c:/Users/Kassem/Desktop/theme__power-fuel/templates/product.json) with neutral heading **"Pairs Well With"** (auto-hides cleanly when no complementary products are configured in Search & Discovery).

### Approved Editorial Pairings (Zero Fabricated Sales Claims)

| Source Product(s) | Recommended Complementary Target(s) | Rationale |
| :--- | :--- | :--- |
| **Powders** (`whey-chocolate`, `whey-vanilla`, `isolate`, `clear-whey-protein`, `casein`, `micellar-casein-blend`, `plant-protein`, `mass-gainer`, `creatine-300`, `creatine-500`, `bcaa`, `eaa`, `glutamine-powder`, `preworkout`, `caffeine-free`, `electrolytes`) | `shaker` (`SAR 29`), `water-bottle` (`SAR 39`), `insulated-stainless-steel-bottle` (`SAR 59–79`) | Practical mixing vessel for powdered supplements. |
| **Floor / Core Equipment** (`ab-wheel`, `pushup-bars`) | `exercise-mat` (`SAR 89`) | Floor cushioning and grip for core/push-up training. |
| **Lifting Belt** (`lifting-belt`) | `lifting-straps` (`SAR 39`), `wrist-wraps` (`SAR 45`) | Complementary lifting-support accessories. |
| **Energy Gel** (`energy-gel`) | `hydration-tablets` (`SAR 25–43`), `water-bottle` (`SAR 39`) | Portable hydration pairing. |

### Safety Exclusions (Do NOT Auto-Pair)
- **Do NOT** pair `preworkout` with `energy-gel` or other caffeinated/stimulant products.
- **Do NOT** automatically bundle or cross-pair multiple `Vitamins & Minerals` (`multivitamin`, `vitamin-d`, `zinc`, `magnesium`, `omega3`) without verified label/dosage guidance.
- **Do NOT** label recommendations *"Best Sellers"*, *"Frequently Bought Together"*, or *"Customer Favorites"* (no verified order history exists).

### Exact Shopify Admin Steps — Complementary Products & Arabic Heading
1. Open **Shopify Admin → Apps → Search & Discovery → Recommendations**.
2. Select a source product (e.g., `whey-chocolate`), scroll to **Complementary products**, add the approved targets (`shaker`, `water-bottle`), and click **Save**.
3. Open **Shopify Admin → Apps → Translate & Adapt → Theme → Product template** and translate `"Pairs Well With"` to `"منتجات مكملة"` for Arabic.

---

## 3. Cart Drawer Recommendations Readiness
- Refresh's native [snippets/cart-drawer.liquid](file:///c:/Users/Kassem/Desktop/theme__power-fuel/snippets/cart-drawer.liquid#L59-L63) already supports an optional empty-cart collection via `settings.cart_drawer_collection` and hides itself cleanly when unconfigured.
- No hardcoded product handles or unverified shipping/cross-sell claims were added.
