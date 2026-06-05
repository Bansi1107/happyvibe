# Surat Gift Express MVP Website

A simple editable static website for a Surat same-day gifting business.

## Files

- `index.html` — website sections and text
- `styles.css` — design/colors/layout
- `products.js` — easiest file to edit products, prices and WhatsApp number
- `script.js` — product rendering and WhatsApp form logic

## How to edit

### Change WhatsApp number
Open `products.js` and edit:

```js
const BUSINESS_WHATSAPP_NUMBER = "919999999999";
```

Use country code without `+`. Example: `919876543210`.

### Add a product
Copy one product block inside `PRODUCTS` in `products.js`:

```js
{
  name: "New Gift Name",
  category: "Birthday",
  price: 999,
  delivery: "Same day",
  emoji: "🎁",
  description: "Short product description."
}
```

### Change brand name
Edit `BUSINESS_NAME` in `products.js` and visible text in `index.html`.

## How to run locally

Just open `index.html` in a browser.

Or run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Suggested next steps

1. Replace placeholder WhatsApp number.
2. Replace brand name after you decide final name.
3. Add real product photos later instead of emojis.
4. Add Google Analytics / Meta Pixel when running ads.
5. Deploy on Netlify, Vercel, Hostinger, or any static hosting.
