# Sanskriti Ghee — Media Assets Folder

This folder is reserved for your custom product and banner photographs.

Currently, the site uses generated placeholder photographs located in:
- `/src/assets/images/hero_sanskriti_ghee_1798572601705.jpg` (Hero banner)
- `/src/assets/images/product_edible_ghee_1798572600135.jpg` (Edible Ghee — ₹799/kg)
- `/src/assets/images/product_puja_ghee_1798572603422.jpg` (Puja Ghee — ₹249/kg, non-edible)
- `/src/assets/images/product_til_oil_1798572602574.jpg` (Til Oil — ₹199/kg)
- `/src/assets/images/product_puja_thali_1798572603149.jpg` (Puja Thali — ₹399)
- `/src/assets/images/product_hawan_samagri_1798572603477.jpg` (Hawan Samagri — ₹399)

## How to Replace Images With Your Own Photos

1. Save your real shop/product photographs here (recommended: `.jpg` or `.webp`, 4:3 ratio for products and 16:9 ratio for the hero banner).
2. Update the image path inside `HERO_IMAGE_PATH` and the `PRODUCTS` array at the top of `/script.js`.
3. If deploying via Vite, place static files under `/public/assets/` or `/src/assets/images/` so they are included automatically in the production build.
