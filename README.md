# QuickBite — Food Delivery Website

A responsive, five-page static website project built with HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — Home / featured food
- `menu.html` — Food menu with category filters and add-to-cart buttons
- `about.html` — Brand story and values
- `offers.html` — Sample offers and copyable promo code
- `contact.html` — Contact details and validated demo form

## Features
- Responsive layout for desktop, tablet and mobile
- Shared navigation and footer on all five pages
- Shopping cart saved in browser `localStorage`
- Menu category filters
- Add and remove cart items, automatic totals
- Contact form validation and confirmation
- No build step or paid service required

## Run locally
Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Deploy free on Vercel
1. Create a GitHub repository and upload this project.
2. Sign in to Vercel with GitHub.
3. Select **Add New → Project** and import the repository.
4. Keep the framework preset as **Other**. Leave build and output settings empty.
5. Click **Deploy**.

## Important demo notes
This is a front-end student project. The cart is stored only in the visitor's browser. Checkout does not process orders or payments, and the contact form does not send email. To accept real orders, connect a secure backend and payment/order service. Replace sample contact details and menu content before presenting it as a real business.

Food photos are loaded from Unsplash URLs and Google Fonts are loaded online, so an internet connection is needed for those assets.
