# Design Document

## Overview

This prototype replicates the MercadoLibre item detail page with a React frontend and a FastAPI backend. The goal was to build a functional, well-tested, and responsive product detail experience within a time-constrained exercise.

---

## Design Choices

### 1. Search bar prototype

A search bar was added at the top of the page to make the layout feel more like a real e-commerce product page. It is not wired to any backend search functionality — its purpose is purely presentational, grounding the item detail view within a recognizable storefront context.

### 2. "You may also be interested in" navigation bar

Each product title in the top recommendation row is a clickable link. Titles are also truncated to a short display name (e.g. "Samsung Galaxy S25" instead of the full attribute-laden title) to fit the constrained horizontal space and keep the bar scannable.

### 3. Product quantity selector

The quantity dropdown is dynamically bounded by the available stock for each product. Rather than showing a fixed range, it reflects the actual `available_quantity` field from the backend, so the selector always matches real inventory.

### 4. Color variant selection

Color selection is enabled for the Samsung Galaxy A55 only (Dark Blue and Lilac). Implementing full variant support across all products was out of scope for this demo, so the feature was scoped to one product to demonstrate the interaction pattern without requiring a complete variant data model for every item.

### 5. Product image interactions

Several interactions were implemented on the main product image:

- **Magnify toggle:** Clicking the image enters a magnified view; clicking again dismisses it.
- **Left/right navigation:** Arrow buttons allow cycling through all product images.
- **Thumbnail hover and click:** Hovering over a thumbnail previews that image; clicking locks the selection so it persists after the cursor moves away.
- **Wishlist heart (local storage):** The heart icon in the top-right corner of the image persists its state across page reloads using the browser's local storage, so a saved item stays saved without requiring a user account.
- **Zoom follows cursor:** When the image is magnified, the transform origin tracks the mouse position in real time, so the user can pan around the zoomed image naturally rather than seeing a fixed center crop.
- **Heart pop micro-animation:** The wishlist heart scales up briefly on click (`scale-125` for 300ms) to give tactile feedback before settling.

### 6. Full mock product catalog

Seven mock products were created so that every recommendation link in the prototype resolves to a real item detail page. This makes the recommendation modules fully navigable rather than dead-ended, giving a more complete demo experience.

### 7. Recommendation carousel navigation

All left and right arrow buttons in the recommendation modules (both the "Related Products" and the "Samsung Product" module) are functional. They scroll through the available products rather than being decorative placeholders.

---

## Technology Choices

### Backend

| Option | Pros | Cons |
|--------|------|------|
| **FastAPI** | Auto-generated docs (Swagger UI), built-in Pydantic validation, async support, excellent test tooling with pytest, large community | Newer than Flask/Django, smaller ecosystem |
| Flask | Lightweight, very familiar | No built-in validation, no auto docs, more boilerplate for typed APIs |
| Django REST Framework | Mature, batteries-included | Heavy for a prototype, steep setup overhead |

**Chosen: FastAPI.** It offered the best balance of speed of development and built-in quality features — automatic OpenAPI documentation at `/docs`, native request/response validation via Pydantic, and first-class pytest integration. These made it easy to build a clean, well-documented API quickly without sacrificing correctness.

### Frontend

| Option | Pros | Cons |
|--------|------|------|
| **React + TypeScript + Vite** | Huge ecosystem, excellent docs, fast HMR with Vite, TypeScript catches bugs at compile time, React Testing Library is mature | More setup than plain JS |
| Vue 3 | Gentle learning curve, good docs | Smaller ecosystem, fewer testing resources |
| Next.js | SSR out of the box | Overkill for a prototype with no SEO requirements |

**Chosen: React + TypeScript + Vite.** React's ecosystem provides the most comprehensive documentation and community support, which is valuable when building quickly. TypeScript adds compile-time safety that reduces runtime bugs. Vite's dev server is significantly faster than Create React App and includes a built-in proxy for local API calls, eliminating CORS issues during development.

### Styling

**Chosen: Tailwind CSS** over plain CSS or CSS Modules. Tailwind's utility classes allow rapid UI iteration without context-switching between files. The design closely mirrors MercadoLibre's layout, which required precise spacing and color control — Tailwind's design tokens made this straightforward.

### Testing

- **Backend:** pytest + pytest-cov. The standard Python testing stack with excellent coverage reporting.
- **Frontend:** Vitest + React Testing Library. Vitest is natively integrated with Vite (no separate config needed), and React Testing Library encourages testing from the user's perspective rather than implementation details.

---

## Challenges & Solutions

### 1. Reference image was in Spanish

The provided MercadoLibre screenshot was in Spanish, making it difficult to identify what each UI module represented. Used ChatGPT to generate an English-translated version of the image, which served as a clearer reference for mapping each section to its corresponding component during implementation.

### 2. Product images could not be fetched automatically

Claude Code CLI cannot fetch images from the web directly. To populate the 7 mock products with real product images, a collaborative workflow was used: Claude Code identified the next product that needed an image and prompted for it, the image was manually downloaded and placed in the specified location, and Claude Code was notified when the file was ready to generate the correct reference path. This was repeated for each of the 7 products.

### 3. Seller rating visualization was ambiguous

The reference image showed a colored bar-based rating system for sellers whose meaning was unclear without MercadoLibre-specific context. A judgment call was made to replace it with a standard star rating system, which is universally understood and communicates the same information more clearly to users unfamiliar with the platform.

### 4. "You may also be interested in" navigation bar

It was unclear from the reference image whether the top row of product names was intended to be static text or interactive links. A judgment call was made to make each item title a clickable link, improving navigation between products.

A secondary challenge arose from product titles being too long for the space (e.g. "Samsung Galaxy S25 5G 256GB/12GB Phantom Black Dual SIM"). These were truncated using an AI agent to extract just the model name (e.g. "Samsung Galaxy S25"), removing attribute suffixes like storage size, color, and connectivity.

This raised a broader design consideration: in a production system, a dedicated short display name field would likely be stored alongside the full product title in the database. This truncated form has value beyond just this UI context — it can be reused in notification messages, browser tab titles, recommendation carousels, search result snippets, and any other space-constrained surface. Maintaining it as a first-class data field (potentially generated and kept up to date by an AI agent) would be more robust and consistent than deriving it on the fly in the frontend.

---

## Architecture Summary

The frontend communicates with the backend exclusively through REST API calls. Vite's dev proxy forwards all `/items` requests to `localhost:8000`, so no CORS configuration is needed during development. The backend reads from a local `items.json` file as its data source, with no database dependency. All data is validated through Pydantic models before being returned to the client.

This separation of concerns means the frontend and backend can be developed, tested, and deployed independently.
