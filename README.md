# Paradise Nursery — Plant Shopping Application

Paradise Nursery is an interactive online plant-shop demonstration built with
React, Redux Toolkit, React Redux, and Vite for the IBM final project.

## Features

- A landing page with a greenhouse background, company name, About Us details,
  and a **Get Started** button.
- **18 distinct plants**, arranged in **3 categories with 6 plants each**:
  Leafy favorites, Fragrant favorites, and Easy-care greens.
- Every product has a photograph, name, description, price, and light-care note.
- Category filters and Add to Cart buttons that disable once a plant is in the cart.
- A shared Home / Plants / Cart navigation bar with a dynamic total-unit badge.
- A Redux shopping cart with quantity controls, item deletion, per-item totals,
  total plant quantity, and the total order cost.
- Removing a product makes its Add to Cart button available again.
- A Checkout button opening a **Coming Soon** dialog, and Continue Shopping links.
- Responsive layouts, keyboard navigation, focus indicators, live announcements,
  alternative image text, and a keyboard-accessible checkout dialog.

Prices are stored in integer cents. Cart state is kept for the current page
session; refreshing the application starts a new cart. Checkout is a demo and
does not place an order or take payment.

## Run locally

Requires Node.js 20.19+ or 22.12+ (verified with Node.js 24).

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. The default is `http://localhost:5173`.

```sh
npm test
npm run build
npm run preview
```

The production build is created in `dist/`. Relative asset paths and hash-based
navigation support static hosting at a root URL or within a subdirectory.

## Assignment submission files

| Task | File | Requirement |
| --- | --- | --- |
| 1 | [README.md](README.md) | Project name and details |
| 2 | [src/AboutUs.jsx](src/AboutUs.jsx) | Company information |
| 3 | [src/App.css](src/App.css) | Landing-page background image and styling |
| 4 | [src/App.jsx](src/App.jsx) | Landing page and Get Started button |
| 5 | [src/CartSlice.jsx](src/CartSlice.jsx) | Redux cart slice, actions, and totals |
| 6 | [src/ProductList.jsx](src/ProductList.jsx) | Three categories, six plants each, add/disable behavior |
| 7 | [src/CartItem.jsx](src/CartItem.jsx) | Cart, quantity controls, deletion, totals, checkout and continue shopping |

The navbar is shared by all pages through [src/Navbar.jsx](src/Navbar.jsx) and
[src/App.jsx](src/App.jsx). The catalogue is in [src/plants.json](src/plants.json).

## Verification

Eight automated tests exercise the actual Redux reducer and catalogue:
adding products, repeat adds, increment/decrement, minimum quantity, deletion,
re-adding, invalid updates, missing IDs, empty totals, and catalogue/image integrity.

Browser checks cover Get Started, all 18 products, category filtering, disabled
Add to Cart buttons, the dynamic cart count, quantity changes, deletion,
re-adding, empty-cart behavior, Continue Shopping, the Coming Soon dialog,
and desktop/mobile layouts.

Example verified cart sequence: Snake Plant ($15) + Spider Plant ($12) = $27;
increasing Snake Plant to two gives 3 total units and $42; decreasing it returns
to $27; deleting Snake Plant leaves 1 unit and $12.

## Sources and image credits

The project adapts the plant catalogue from the
[official IBM e-plantShopping starter](https://github.com/ibm-developer-skills-network/e-plantShopping).
The shopping logic, components, interface, and tests were implemented for this project.
Photos are included locally so the product images do not depend on live image hosts.

- Catalogue photo source URLs are recorded in [IMAGE_CREDITS.json](IMAGE_CREDITS.json).
- The greenhouse photo is from
  [Unsplash](https://unsplash.com/photos/lush-green-plants-inside-a-bright-glass-greenhouse-4eGuZKZuMsI).
- Spider Plant: **Nguyễn Dương Khang**, cropped by **Opzwartbeek**,
  [Chlorophytum comosum (cropped).jpg](https://commons.wikimedia.org/wiki/File:Chlorophytum_comosum_(cropped).jpg),
  [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/).
  The downloaded image is unmodified; CSS crops its display to fit the card.
- Other starter catalogue photographs are from Pixabay and Unsplash; their
  original source URLs and applicable provider licenses remain separate from the code license.
- DM Sans and Libre Caslon Display are requested from Google Fonts, with local
  system-font fallbacks if the font service is unavailable.

Application code is provided under [Apache License 2.0](LICENSE). Photographs
retain their respective licenses and credits above.
