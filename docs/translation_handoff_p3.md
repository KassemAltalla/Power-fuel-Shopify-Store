# POWER FUEL — Phase P3: Bilingual & Translation Readiness Handoff

> **Status:** Theme code translations are **100% complete** (`387 / 387` keys in `locales/ar.json`, `0` missing keys, `0` placeholder mismatches). All remaining English strings visible on the Arabic storefront (`/`) are **Shopify Admin-managed content** that must be translated via **Shopify Translate & Adapt** (or Shopify Admin Navigation/Theme Editor), never hardcoded in Liquid.

---

## 1. Code Translations vs. Admin-Managed Translations

| Layer | File / Source | Current Arabic Status | Owner / Tool |
| :--- | :--- | :--- | :--- |
| **Core Storefront UI** (Add to cart, Cart Drawer, Checkout, Search, Facets, Sort, Pagination, Account, Accessibility) | `locales/ar.json` vs `locales/en.default.json` | **100% Complete (`387/387` keys)** | Theme Code (Completed) |
| **Dynamic Direction & Fonts** (`<html lang="ar" dir="rtl">`, `IBM Plex Sans Arabic`, `Inter`, `tabular-nums`) | `layout/theme.liquid`, `assets/pf-tokens.css`, `assets/pf-overrides.css` | **100% Complete** | Theme Code (Completed) |
| **Custom Bilingual Snippets** (`pf-free-shipping-bar`, `pf-cart-discount`, `pf-product-details` defaults, `pf-sibling-links`) | `snippets/pf-*.liquid`, `sections/pf-product-details.liquid` | **100% Bilingual (AR & EN)** | Theme Code (Completed) |
| **Product Catalog** (`50/50` titles & `50/50` descriptions) | Shopify Products | **100% Translated** | Shopify Admin (Completed) |
| **Collection Titles** (`9/9` titles) | Shopify Collections | **100% Translated** (`9/9` descriptions still empty in both EN & AR) | Shopify Admin |
| **Header, Footer, Homepage & Page JSON Settings** | `sections/header-group.json`, `sections/footer-group.json`, `templates/*.json` | **English Only (Needs Translate & Adapt)** | Merchant (Translate & Adapt) |
| **Navigation Menus** (`main-menu`, `footer`) | Shopify Online Store → Navigation | **English Only (Needs Translate & Adapt)** | Merchant (Translate & Adapt) |

---

## 2. Exact Admin-Managed Items Requiring Arabic Translation (Shopify Translate & Adapt)

Open **Shopify Admin → Apps → Translate & Adapt → Arabic** and translate the following sections:

### A. Navigation Menus
- **Main Menu (`main-menu`):** `Home` (`الرئيسية`), `Catalog` (`المنتجات` / `المتجر`), `Contact` (`تواصل معنا`) — plus any added category dropdown links.
- **Footer Menu (`footer`):** `Search` (`بحث`) and any added Support/About page links.

### B. Global Header & Footer (`sections/header-group.json`, `sections/footer-group.json`)
- **Announcement Bar:** `"Welcome to our store"` → merchant-approved Arabic announcement.
- **Newsletter Section:** `"Subscribe to our emails"` (`اشترك في نشرتنا البريدية`), `"Be the first to know about new collections and store updates from POWER FUEL."` (`كن أول من يعلم عن أحدث المجموعات وتحديثات POWER FUEL.`).
- **Footer Blocks:**
  - `POWER FUEL` description: `"Sports nutrition, supplements, and fitness essentials to support your training routine and active lifestyle."` → `"المكملات الغذائية الرياضية وأساسيات اللياقة لدعم روتينك التدريبي وأسلوب حياتك النشط."`
  - `Shop` heading (`تسوق`) & collection link labels (`جميع المنتجات`, `البروتين`, `الكرياتين والأحماض الأمينية`, `الطاقة والترطيب`, `التعافي والحركة`).
  - `Customer Support` heading (`خدمة العملاء`).

### C. Homepage (`templates/index.json`)
- **Hero Banner:** Eyebrow (`"Sports Nutrition & Fitness Essentials"`), Heading (`"Fuel Your Performance. Own Your Progress."`), Description, Primary CTA (`"Shop Supplements"`), Secondary CTA (`"Explore Fitness Essentials"`).
- **Category Showcase:** Heading (`"Shop by Category"`), Description, View All CTA (`"Shop All Products"`), and the 4 custom titles/descriptions (`Creatine & Performance`, `Pre-Workout & Energy`, `Protein & Recovery`, `Recovery & Fitness Essentials`).
- **Featured Collection:** Heading (`"Popular Picks for Your Training"`), Description.
- **Promotional Banner:** Eyebrow (`"Training Support"`), Heading (`"Make Every Workout Count"`), Description, CTA (`"Explore the Collection"`).
- **Benefits & Trust:** Heading (`"Your Training Essentials, All in One Place"`), Description, and all 4 benefit titles & descriptions.
- **Featured Brands & Reviews (when populated):** Headings (`"Shop Your Favorite Brands"`, `"What Customers Say"`) and descriptions.

### D. Product, Collection & Content Page Templates
- **Product Template (`templates/product.json`):** `complementary` heading `"Pairs Well With"` → `"منتجات مكملة"`; `related-products` heading `"You may also like"` → `"قد يعجبك أيضاً"`; `share` label `"Share"` → `"مشاركة"`.
- **Collections List (`templates/list-collections.json`):** `"Explore All Collections"` → `"استكشف جميع المجموعات"` + intro paragraph.
- **Contact (`templates/page.contact.json`):** `"How Can We Help?"` → `"كيف يمكننا مساعدتك؟"` + intro paragraph.
- **Blog (`templates/blog.json`):** `"Training & Nutrition Insights"` → `"مقالات التدريب والتغذية"` + intro paragraph.
- **Alternate Page Templates (once assigned in Admin):** `page.about.json`, `page.faq.json`, `page.shipping-policy.json`, `page.returns-policy.json` (do not use unreviewed machine-generated legal translations for policies).
