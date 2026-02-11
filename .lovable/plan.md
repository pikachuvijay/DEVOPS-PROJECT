

# Premium Fashion E-Commerce Website

## Overview
A visually stunning, high-end fashion e-commerce website with a luxury aesthetic, smooth animations, and full shopping functionality. Think premium brand experience — not a marketplace clone.

---

## Design Direction
- **Color palette**: Deep blacks, crisp whites, warm grays, with subtle gold accents
- **Typography**: Modern sans-serif (Inter/Playfair Display combo for headings + body)
- **Aesthetic**: Generous whitespace, editorial-style imagery, smooth micro-interactions
- **Animations**: Fade-in on scroll, hover scale effects, smooth page transitions

---

## Pages & Features

### 1. Navigation Bar (Sticky, Responsive)
- Minimal fashion-brand logo
- Menu items: Men, Women, Kids, Top Offers, Accessories
- Search bar with autocomplete-style dropdown UI
- Wishlist icon, Cart icon with badge count, Profile/Login dropdown
- Mobile: hamburger menu with slide-in drawer

### 2. Home Page
- **Hero section**: Full-width fashion banner with CTA overlay
- **Seasonal Collections**: Curated cards for Men / Women / Kids
- **Top Offers Carousel**: Horizontal scrollable deals section
- **Accessories Spotlight**: Featured accessories grid
- **Trust Badges**: Fast Delivery, Easy Returns, Premium Quality icons
- **Footer**: Links, newsletter signup, social icons

### 3. Category Pages (Men, Women, Kids, Accessories)
- Grid-based product listing with hover effects
- Sidebar filters: Price range, Size, Color, Brand, Discount
- Sort dropdown: Popularity, Price Low-High, Price High-Low, New Arrivals
- Responsive grid (4 cols desktop → 2 cols tablet → 1 col mobile)

### 4. Product Detail Page
- Image gallery with thumbnail navigation
- Size selector buttons
- Color variant swatches
- Add to Cart / Buy Now buttons
- Wishlist heart toggle
- Product description tabs (Details, Reviews)

### 5. Cart Page
- Item list with product image, name, size, color
- Quantity increment/decrement controls
- Price breakdown (subtotal, discount, total)
- Proceed to Checkout CTA
- Empty cart state

### 6. Wishlist Page
- Saved items grid
- Move to Cart / Remove options

---

## Data & State
- Mock product data with categories, images, sizes, colors, prices, ratings
- React state management for cart and wishlist (Context API)
- Persistent across page navigation via React Router

---

## Technical Approach
- React + TypeScript + Tailwind CSS
- Component-based architecture with reusable UI pieces
- React Router for all page navigation
- Tailwind animations + CSS transitions for micro-interactions
- Placeholder images from Unsplash for fashion products
- Clean folder structure: pages, components, data, context, hooks

