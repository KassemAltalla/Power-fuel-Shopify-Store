# POWER FUEL — Footer Contact, Social Media & Business Information Guide

This guide explains how to configure the POWER FUEL footer's **Contact Us**, **Social Media**, and **Business Registration & VAT Information** directly from **Shopify Theme Editor** without editing code.

---

## Pre-Launch Checklist (Must Replace Before Production)

The following **development placeholder values** are pre-populated for testing and **must be replaced** with verified real business details before launching the live store:

| Area | Setting | Development Placeholder | Action Required |
|---|---|---|---|
| **PF Contact Us** | WhatsApp international number | `966500000000` | Replace with official WhatsApp Business number (country code + digits, no `+` or spaces). |
| **PF Contact Us** | Phone number | `+966 50 000 0000` | Replace with official customer support phone number. |
| **PF Contact Us** | Email address | `support@example.com` | Replace with official store support email. |
| **PF Social Media** | All 6 platform URLs | *(empty)* | Add official `https://...` profile URLs for active accounts. |
| **PF Business Info** | Commercial Registration number | `1010000000` | Replace with verified official CR number. |
| **PF Business Info** | VAT number | `300000000000003` | Replace with verified official ZATCA VAT registration number. |

---

## How to Open Footer Settings in Theme Editor

1. Open **Shopify Admin** → **Online Store** → **Themes** → **Customize**.
2. In the left sidebar, scroll down to the **Footer** section group and expand **Footer**.
3. You will see all footer blocks, including:
   - **POWER FUEL** (brand description)
   - **Shop** (collection links)
   - **Customer Support** (footer menu)
   - **PF Contact Us**
   - **PF Social Media**
   - **PF Business Info**
4. Click any block to customize its settings, or click the eye icon / enable checkbox to hide it.
5. Click **Save**.

---

## 1. Configuring Contact Information (`PF Contact Us`)

### WhatsApp
- **WhatsApp international number**: Enter digits only with country code (e.g. `9665XXXXXXXX`). Spaces, dashes, or `+` are automatically stripped when building `https://wa.me/<number>?text=<encoded_message>`.
- **WhatsApp button label**: Leave blank to use the automatic bilingual default (**Arabic:** `تواصل عبر واتساب`, **English:** `Chat on WhatsApp`), or enter custom text.
- **WhatsApp default message**: Leave blank to use the automatic bilingual default (**Arabic:** `مرحباً، أود الاستفسار عن أحد منتجات POWER FUEL.`, **English:** `Hello, I have a question about a POWER FUEL product.`), or enter custom text. The message is automatically URL-encoded.

### Phone & Email
- **Phone number**: Enter a valid phone number (e.g. `+966 5X XXX XXXX`). Automatically generates a `tel:` link.
- **Email address**: Enter a valid email address. Automatically generates a `mailto:` link.

### Hiding Individual Methods or the Entire Contact Area
- Uncheck **Show WhatsApp button**, **Show Phone button**, or **Show Email button** to hide individual buttons — or leave a method's value blank (invalid or empty values automatically hide the button so no broken links ever render).
- Uncheck **Enable contact area** to hide the entire contact block.

### Appearance
- Choose **Button layout** (`Stacked` or `Inline wrap`), **Button style** (`Outline`, `Solid`, or `Subtle`), colors (`Button background`, `Button text`, `Icon color`), **Border radius** (`0–20px`), and **Spacing** (`6–20px`).

---

## 2. Configuring Social Media Links (`PF Social Media`)

Supported platforms: **Instagram**, **Facebook**, **X (Twitter)**, **TikTok**, **Snapchat**, **YouTube**.

- Enter full `https://` URLs (e.g. `https://www.instagram.com/yourhandle`).
- **Security & Validation:** Any platform with an empty URL or a non-`http://`/`https://` URL is automatically hidden — no fake or broken links are ever rendered.
- Use the individual **Show [Platform]** toggles to hide a platform without deleting its URL, or uncheck **Enable social media area** to hide the entire block.
- External links open in a new tab with `rel="noopener noreferrer"` when **Open links in a new tab** is enabled.
- Customize **Icon size** (`16–28px`), **Icon color**, **Hover color**, **Background style** (`None`, `Subtle circle`, `Outlined circle`), **Icon spacing**, and **Alignment**.

---

## 3. Configuring Business Registration & VAT Info (`PF Business Info`)

- Replace the development placeholders (`1010000000` and `300000000000003`) with your verified official **Commercial Registration** and **VAT** numbers.
- Leave **CR label** and **VAT label** blank to use the automatic bilingual defaults (`السجل التجاري` / `Commercial Registration`, `الرقم الضريبي` / `VAT Number`), or enter custom labels.
- **Auto-Hide Empty Fields:** If a number or business name is cleared (or its individual visibility toggle is unchecked), neither its label nor value will render.
- Customize **Text color**, **Label color**, **Font size** (`12–16px`), **Vertical spacing**, and **Alignment**.

---

## 4. Bilingual Translation Behavior (Translate & Adapt)

- **Default Labels & Messages:** When label/message fields are left blank, the theme automatically displays the exact Arabic copy on Arabic locales (`/`) and English copy on English locales (`/en`).
- **Custom Merchant Text:** If you type custom headings, intro text, button labels, WhatsApp messages, or registration labels into Theme Editor, translate those custom overrides in **Shopify Admin → Apps → Translate & Adapt → Online Store → Themes → Footer**.
