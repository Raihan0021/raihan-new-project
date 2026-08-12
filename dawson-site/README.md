# Dawson Landscaping & Maintenance — Lead Generation Website

A fast, responsive, GitHub Pages-ready static website concept for a Perth landscaping business.

## Included
- Responsive HTML/CSS/JS
- Dawson supplied logo artwork
- Local image assets
- Mobile navigation
- Lead-focused quote form
- CTA click + quote form event layer ready for GA4
- LandscapingBusiness JSON-LD schema
- SEO title/description and semantic page structure
- Accessible labels, focus states and skip link

## GitHub Pages
1. Upload the contents of this folder to a GitHub repository.
2. In **Settings → Pages**, choose the `main` branch and `/root` folder.
3. Save. GitHub will publish `index.html`.

## Before production launch
The demo is deliberately self-contained, so the quote form currently captures a test lead in the browser's localStorage and shows a confirmation message. Connect the form to the client's preferred endpoint (Formspree, Netlify Forms, WordPress/API, etc.) before accepting real enquiries.

Also replace:
- demo phone/email details with the client's real details
- demo project imagery with Dawson-owned project photography
- testimonial copy with verified customer reviews
- GA4 Measurement ID

## GA4 event setup
The JS already pushes:
- `cta_click`
- `quote_form_submit`

Add the client's GA4 Google tag in `<head>` when their Measurement ID is available.

## Image sources / demo credits
The image assets were collected from public web sources for this design concept. Verify the final licence/usage terms and replace with client-owned project photos before commercial launch.
- Hero: Live Outdoors, Australia — https://liveoutdoors.com.au/
- Pool project: ArchiPro — https://archipro.com.au/
- Evening garden: Houzz — https://www.houzz.com.au/
- Paving garden: Homes & Gardens — https://www.homesandgardens.com/
- Paving: Spatiul Construit — https://www.spatiulconstruit.ro/

The supplied Dawson logo files are kept locally under `assets/images/`.
