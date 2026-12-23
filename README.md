# Yum Prum Bakery

A responsive bakery website concept for Yum Prum in Lahore. Visitors can browse 22 cakes, treats and drinks, save favourites, customise a cake and prepare a WhatsApp enquiry.

## Run locally

The website lives in `site/`. It uses HTML, CSS and JavaScript with local images and fonts. No package installation or build step is needed.

From the repository root, run this command with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open [the homepage](http://127.0.0.1:8000/) or [a sample product](http://127.0.0.1:8000/products/rose.html). For static hosting, use `site/` as the publish directory.

## Project guide

| Location | Contents |
| --- | --- |
| `site/index.html` | Homepage, cake book, menu, gallery, reviews, custom cake studio, visit details and FAQs |
| `site/catalog.js` | Catalogue and media data |
| `site/app.js` | Navigation, filters, favourites, order bag and enquiry previews |
| `site/products/` | Product pages and their shared styles and interactions |
| `site/assets/` | Product photography, illustrations, brand graphics and fonts with licence files |

## Demo status

The main order bag previews a message. Some product and contact links open WhatsApp directly. No payment, reservation or inventory service is connected. Favourites and bag data are stored in the visitor's browser.

Before a public launch, confirm menu details, imagery, reviews, hours and contact information with the bakery. Check the WhatsApp destinations in the homepage, `app.js`, `sections.js` and `products/product-theme.js`. Review the homepage search indexing setting after approval.

## Quick checks

- Try a menu search, switch categories, expand all 22 items and open a product.
- Check navigation, favourites and the order bag on desktop and mobile.
- Preview a custom inscription and review the enquiry without sending it.
