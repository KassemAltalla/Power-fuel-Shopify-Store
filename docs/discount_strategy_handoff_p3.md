# POWER FUEL — Phase P3: Discount Strategy & Pricing Integrity Audit

> **Status:** Read-only pricing audit based on live catalog extraction (`50` published products, `90` variants). **Zero** prices or compare-at prices were modified.

---

## 1. Observed Storewide Compare-At Pricing Pattern
- **Products Marked on Sale:** `50 / 50` (`100%` of the published catalog)
- **Variants with `compare_at_price > price`:** `90 / 90` (`100%` of all variants)
- **Invalid Compare-At Prices (`compare_at_price <= price`):** `0`
- **Observed Discount Percentage Range (across all 90 variants):**
  - **Minimum:** `13%`
  - **Median:** `17%`
  - **Maximum:** `29%`

---

## 2. Commercial, Trust & Compliance Risks of Permanent Storewide Discounting
1. **Erosion of Promotional Urgency:** When every single SKU (`50/50`) shows a red `-XX%` sale badge permanently, customers perceive the sale price as the ordinary price and ignore real seasonal campaigns (e.g., Ramadan, Saudi National Day, Founding Day, White Friday).
2. **Reduced Visual Hierarchy on Collection Grids:** Red `-XX%` badges appear on all 50 cards simultaneously, eliminating visual contrast between genuinely promoted hero items and evergreen catalog staples.
3. **Consumer Protection / Reference-Price Scrutiny:** In Saudi Arabia (Ministry of Commerce e-commerce promotional guidelines) and international retail standards, strikethrough reference prices (`compare_at_price`) should reflect a genuine prior selling price or verified manufacturer MSRP, not a permanent synthetic anchor.

---

## 3. Theme UI Audit (No Misleading Urgency)
Verified across all POWER FUEL theme files (`snippets/card-product.liquid`, `snippets/pf-discount-label.liquid`, `snippets/price.liquid`, `sections/pf-promo-banner.liquid`, `snippets/cart-drawer.liquid`):
- **Zero** fake countdown timers or "limited-time offer" banners.
- **Zero** hardcoded discount percentages or invented "Save X SAR" claims.
- **Accurate Math Only:** `-XX%` badges render **strictly** when Shopify's live `compare_at_price > price` on an available item; if the merchant removes `compare_at_price` on standard SKUs in Shopify Admin, the red sale badge and strikethrough price disappear automatically with zero theme edits required.

---

## 4. Recommended Merchant Pricing Review Checklist (Shopify Admin)
1. **Establish True Baseline Prices:** Remove `compare_at_price` from evergreen core items that are sold at regular everyday price (targeting `70%–85%` full-price catalog baseline).
2. **Reserve `compare_at_price` for Real Promotions:** Apply compare-at pricing selectively to genuine campaign SKUs, bundle savings, or seasonal clearance items.
3. **Use Shopify Automatic Discounts / Discount Codes for Campaigns:** Pair with the Cart Drawer's native `<pf-cart-discount>` code input (tested in Phase 6 refinement) for time-bound promo codes with real start/end dates in Shopify Admin.
