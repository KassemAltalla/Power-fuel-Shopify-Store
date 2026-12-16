# POWER FUEL — Homepage Customization Guide

This guide explains how to customize every section of the **POWER FUEL** homepage directly from the **Shopify Theme Editor** without editing Liquid, CSS, or JSON files.

---

## How to Open the Theme Editor

1. Open **Shopify Admin** → **Online Store** → **Themes**.
2. Click **Customize** on your POWER FUEL theme.
3. Ensure the page selector at the top is set to **Home page**.
4. Use the left sidebar to select any section or block, edit its settings, reorder sections/blocks by dragging, or click the eye icon to hide/show a section.
5. Use the viewport switcher at the top right to preview **Desktop**, **Mobile**, and **Full screen**, and use the market/language switcher to preview **Arabic (RTL)** and **English (LTR)**.
6. Click **Save** to publish your changes.

> **Note on Bilingual Content:** Text entered in Theme Editor settings (headings, descriptions, button labels) can be localized into Arabic and English using Shopify's **Translate & Adapt** app.

---

## 1. Hero Banner (`PF Hero Banner`)

The primary top-of-page banner communicating POWER FUEL's brand value proposition and main calls to action. Defaults use a dark athletic background (`#111827`) with high-contrast light text (`#FFFFFF` / `#E5E7EB`) and lime primary CTA (`#A3E635`).

### Available Settings

| Group | Settings |
|---|---|
| **Content** | Eyebrow badge, Show/hide heading, Heading text, Heading tag (`h1` / `h2`), Show/hide description, Description (rich text) |
| **Buttons** | Show/hide primary button, Primary label & URL, Show/hide secondary button, Secondary label & URL |
| **Colors** | Heading text color (`#FFFFFF`), Description text color (`#E5E7EB`), Fallback background color (`#111827`), Primary button background (`#A3E635`) & text (`#111827`), Secondary button background (`#1F2937`) & text (`#FFFFFF`), Color scheme |
| **Images & Overlay** | Desktop background image, Mobile background image, Desktop image focal point, Mobile image focal point, Image fit (`cover` / `contain`), Overlay style (`None` / `Solid` / `Dark gradient` / `Solid + dark gradient`), Overlay color (`#111827`), Overlay opacity (`0–80%`) |
| **Layout & Typography** | Horizontal alignment (`Start` / `Center` / `End`), Vertical position (`Top` / `Center` / `Bottom`), Max content width (`400–960px`), Desktop height (`320–720px`), Mobile height (`280–640px`), Desktop heading size (`28–64px`), Mobile heading size (`22–44px`), Desktop description size (`14–24px`), Mobile description size (`13–20px`), Content padding (`16–80px`) |
| **Section Spacing** | Top padding (`0–96px`), Bottom padding (`0–96px`) |

### Tips
- Always keep at least 4.5:1 text contrast over background photos by enabling **Overlay** or **Dark gradient overlay**.
- Upload a dedicated vertical/square **Mobile background image** if the desktop banner crops awkwardly on phones.

---

## 2. Category Showcase (`PF Category Showcase`)

Displays merchant-selected Shopify collections in a responsive card grid (up to 12 category blocks).

### Available Settings

| Group | Settings |
|---|---|
| **Content** | Show/hide heading, Heading, Show/hide description, Description, View All link label & URL |
| **Layout & Cards** | Desktop columns (`2–5`), Tablet columns (`2–4`), Mobile columns (`1–2`), Image aspect ratio (`1/1`, `4/3`, `4/5`, `16/9`), Image fit (`cover` / `contain`), Card border radius (`0–24px`), Card gap (`8–32px`) |
| **Colors** | Color scheme, Section heading color, Category title color, Card background color, Card border color |
| **Section Spacing** | Top padding (`0–96px`), Bottom padding (`0–96px`) |
| **Category Block** | Show/hide block, Collection selector, Custom image override, Custom title override, Short description, Optional card button label |

### Tips
- Drag category blocks in the Theme Editor sidebar to control their display order.
- Use the per-block **Show category** checkbox to temporarily hide a category without deleting its configuration.

---

## 3. Featured Collection (`Featured collection`)

Uses Shopify Refresh's native product grid and POWER FUEL's product cards (preserving quick-add, variant selection, hover secondary images, and discount badges).

### Available Settings

| Group | Settings |
|---|---|
| **Collection & Products** | Collection selector, Maximum products to show (`2–25`) |
| **Text** | Heading, Heading size, Description, Show collection description from Admin, Description style |
| **Layout & View All** | Desktop columns (`1–6`), Enable desktop slider, Full width, Show View All button, **Custom View All label (optional)**, View All button style |
| **Colors** | Color scheme, **Custom background color (optional)**, **Custom text color (optional)** |
| **Product Card** | Image ratio (`Adapt` / `Portrait` / `Square`), Image shape, Show second image on hover, Show vendor, Show product rating (only renders when genuine rating metafields exist), **Show compare-at price**, Quick add (`None` / `Standard` / `Bulk`) |
| **Mobile & Spacing** | Mobile columns (`1` / `2`), Enable swipe on mobile, Top padding (`0–100px`), Bottom padding (`0–100px`) |

---

## 4. Featured Brands (`PF Featured Brands`)

Displays brands carried by POWER FUEL (up to 12 brand blocks). Automatically hides on the storefront when no visible brand blocks are configured (when **Hide section when no brands are configured** is checked).

### Available Settings

| Group | Settings |
|---|---|
| **Content** | Show/hide heading, Heading, Show/hide description, Description, Hide section when no brands are configured |
| **Layout & Logo Sizing** | Desktop columns (`3–6`), Mobile columns (`1–3`), Logo max height (`24–80px`), Logo image fit (`contain` / `cover`), Card border radius (`0–24px`) |
| **Colors** | Color scheme, Section background (optional), Section text color (optional), Logo card background (`#FFFFFF`), Card border color (`#E5E7EB`) |
| **Section Spacing** | Top padding (`0–96px`), Bottom padding (`0–96px`) |
| **Brand Block** | Show/hide brand, Brand name, Brand logo image, Destination link (optional) |

---

## 5. Promotional Banner (`PF Promotional Banner`)

A full-width framed banner card for seasonal campaigns, collection highlights, or store announcements.

### Available Settings

| Group | Settings |
|---|---|
| **Content** | Eyebrow badge, Show/hide heading, Heading, Show/hide description, Description (rich text) |
| **Buttons** | Show/hide primary button, Primary label & link, Show/hide secondary button, Secondary label & link |
| **Images & Overlay** | Desktop background image, Mobile background image, Desktop image focal point, Mobile image focal point, Overlay color (`#111827`), Overlay opacity (`0–80%`) |
| **Layout & Height** | Horizontal alignment (`Start` / `Center` / `End`), Vertical alignment (`Top` / `Center` / `Bottom`), Max content width (`400–960px`), Desktop minimum height (`200–560px`), Mobile minimum height (`200–480px`) |
| **Colors** | Text color tone (`Dark` / `Light`), Heading color override (optional), Description color override (optional), Primary button background & text, Secondary button background & text, Color scheme |
| **Section Spacing** | Top padding (`0–96px`), Bottom padding (`0–96px`) |

---

## 6. Benefits & Trust (`PF Benefits & Trust`)

Highlights store benefits and customer value propositions using up to 8 repeatable benefit blocks.

### Available Settings

| Group | Settings |
|---|---|
| **Visibility & Content** | Show section, Show/hide heading, Heading, Show/hide description, Description, Hide section when empty |
| **Layout & Cards** | Section layout (`Responsive grid` / `Horizontal strip`), Item alignment (`Icon beside text` / `Icon above text`), Desktop columns (`2–4`), Mobile columns (`1` / `2`), Card border radius (`0–24px`), Card gap (`8–32px`) |
| **Colors** | Color scheme, Icon color (`#111827`), Icon background color (`#F5F6F8`), Title text color (`#111827`), Description text color (`#4B5563`), Card background color (`#FFFFFF`), Card border color (`#E5E7EB`) |
| **Section Spacing** | Top padding (`0–96px`), Bottom padding (`0–96px`) |
| **Benefit Block** | Icon selector (11 native icons or None), Heading, Description |

---

## 7. Customer Reviews (`PF Customer Reviews`)

Displays genuine, merchant-entered customer testimonials (up to 12 blocks). Automatically hides on the storefront when no review blocks contain both a customer name and review text.

### Available Settings

| Group | Settings |
|---|---|
| **Visibility & Content** | Show section, Show/hide heading, Heading, Show/hide description, Description |
| **Layout & Cards** | Desktop columns (`2–4`), Mobile columns (`1` / `2`), Card border radius (`0–24px`), Card gap (`8–32px`) |
| **Colors** | Color scheme, Card background color (`#FFFFFF`), Card text color (`#111827`), Star rating color (`#F59E0B`) |
| **Section Spacing** | Top padding (`0–96px`), Bottom padding (`0–96px`) |
| **Review Block** | Customer display name, Customer photo (optional), Review text, Rating (`0–5`, where `0` hides stars), Referenced Shopify product (optional), Product name text fallback (optional) |
