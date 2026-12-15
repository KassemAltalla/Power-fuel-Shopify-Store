# POWER FUEL — Phase P1: Product Content, Image Checklist & Sibling Proposal

> **Status:** Local theme support implemented (`custom.specifications` accordion + optional `custom.sibling_products` links in `sections/pf-product-details.liquid`, plus single-image gallery spacing in `assets/pf-product.css`). Zero specs, dimensions, or images were invented.

---

## Part A — Missing Manufacturer / Packaging Data for 5 Short-Description Hardgoods

Populate verified details in each product's Shopify description and/or the `custom.specifications` (`rich_text_field`) metafield:

| Handle & Current Length | Missing Verified Information Needed from Manufacturer / Packaging |
| :--- | :--- |
| **`fabric-hip-resistance-band`** (`52` chars) | Exact band dimensions (length × width), fabric composition (e.g., cotton/polyester/latex blend), non-slip inner grip material, approximate resistance range per level (`Light`, `Medium`, `Heavy`), washing/care instructions. |
| **`massage-stick-roller`** (`58` chars) | Exact diameter and weight for both `40 cm` and `50 cm` variants, roller segment material (PP/TPE/steel core), handle grip material, cleaning instructions. |
| **`knee-sleeves-pair`** (`67` chars) | Material & thickness (e.g., neoprene thickness in mm), **size chart** with knee circumference measurements (cm) for `S`, `M`, `L`, `XL`, stitching/seam type, washing & drying instructions. |
| **`weighted-training-vest`** (`69` chars) | Outer shell fabric, weight-fill material (iron sand / removable plates), whether weights are fixed or adjustable per variant (`5 kg`, `10 kg`, `15 kg`), strap adjustability / chest fit range, care instructions. |
| **`insulated-stainless-steel-bottle`** (`72` chars) | Steel grade (e.g., 18/8 / 304 stainless steel), BPA-free lid certification, height & base diameter for `500 ml` and `750 ml`, cold/hot retention rating (hours, only if tested/stated on packaging), dishwasher-safe vs hand-wash-only guidance. |

---

## Part B — Image Acquisition Checklist (5 Single-Image Products)

All 5 products below currently have only **1 image** (`product.media.size == 1`). The theme now renders single-image PDPs cleanly with zero empty thumbnail rail; upload the following verified photography in Shopify Admin:

### Quality & Format Standards
- **Aspect Ratio:** `1:1` square (`1600×1600 px` minimum, `2000×2000 px` recommended for crisp lightbox zoom).
- **Background:** Crisp `#FFFFFF` or light neutral `#F5F6F8` matching the POWER FUEL light-mode palette.
- **File Format:** High-quality JPEG/PNG/WebP (`< 500 KB` target; Shopify serves WebP/AVIF automatically).

### Required Secondary Views by Product

| Handle | Division | Required Additional Shots |
| :--- | :--- | :--- |
| **`vitamin-d`** | Consumable (Capsules) | 1. Back label / **Supplement Facts** close-up (legible text).<br>2. Ingredients, directions & warnings panel.<br>3. Open bottle / capsule size scale shot. |
| **`multivitamin`** | Consumable (Tablets) | 1. Back label / **Supplement Facts** close-up.<br>2. Ingredients, directions & warnings panel.<br>3. Tablet size scale shot next to bottle. |
| **`protein-brownies`** | Consumable (Snack) | 1. **Nutrition Facts** & allergen panel close-up.<br>2. Packaging shot for both `6 Pack` and `12 Pack` / `Chocolate` & `Salted Caramel` flavors.<br>3. Unwrapped brownie texture close-up. |
| **`micellar-casein-blend`** | Consumable (Powder) | 1. **Supplement Facts** & amino profile label close-up.<br>2. Separate variant shots for `Chocolate` / `Vanilla` and `1 kg` / `2 kg` tubs.<br>3. Scoop / powder texture or mixed glass lifestyle shot. |
| **`massage-ball`** | Hardgoods (Recovery) | 1. Surface texture & firmness close-up.<br>2. Hand-held scale shot showing diameter.<br>3. In-use lifestyle shot (foot/back/shoulder mobility). |

---

## Part C — Sibling-Product Implementation Proposal

### 1. Local Theme Capability Implemented (Safe & Auto-Hiding)
- Created [snippets/pf-sibling-links.liquid](file:///c:/Users/Kassem/Desktop/theme__power-fuel/snippets/pf-sibling-links.liquid) rendered inside `sections/pf-product-details.liquid` (and styled in `assets/pf-product.css` as `44px` bordered option chips showing sibling title + tabular price).
- Backed by a single optional Shopify product metafield: **`custom.sibling_products`** (`list.product_reference`).
- **Safety:** Hides completely (`0` DOM output) on any product where `custom.sibling_products` is blank; never modifies variant data or merges SKUs automatically.

### 2. Recommended Catalog Pairings (Merchant Action in Shopify Admin)

| Group | Products Involved | Recommended Approach |
| :--- | :--- | :--- |
| **Whey Flavor Alternatives** | `whey-chocolate` (SAR 199) ↔ `whey-vanilla` (SAR 199) | **Short-term (No URL disruption):** Link each other via `custom.sibling_products` (optionally also include `isolate` & `clear-whey-protein`). **Long-term:** Consider consolidating into 1 product with `Flavor` variants only if SEO redirects are set up. |
| **Creatine Weight Alternatives** | `creatine-300` (SAR 89) ↔ `creatine-500` (SAR 129) | Link each other via `custom.sibling_products` so shoppers immediately see the `300 g` vs `500 g` value step-up. |
| **Casein Alternatives** | `casein` (900 g, SAR 219) ↔ `micellar-casein-blend` (1 kg / 2 kg, SAR 179–309) | Link each other via `custom.sibling_products` as slow-release protein alternatives. |
| **Gym Gloves Size Limitation** | `gym-gloves` (`Training Gloves - Size L`, SAR 49) | Currently single-size `L`. **Action:** Add `S`, `M`, `XL` variants if stock exists; otherwise clearly confirm `Size L only` in the description and link `wrist-wraps` / `lifting-straps` as complementary hand-support gear via Shopify Search & Discovery. |
