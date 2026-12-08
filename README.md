
# KidzWorld — E-Commerce Store

KidzWorld is an interactive, responsive e-commerce storefront featuring a curated collection of children's books, board games, and handmade gifts. Built using HTML5, CSS3, and vanilla JavaScript, the application delivers a complete client-side shopping experience with product discovery, wishlist management, persistent shopping carts, and simulated checkout.

## Live Demo

[Explore KidzWorld — E-Commerce Store](https://saloni-1919.github.io/KidzWorld-Ecommerce-Store/)

## Overview

KidzWorld combines a playful visual identity with modern e-commerce functionality. Customers can browse products, search the catalog, filter by category, compare prices, save their favorite items, manage shopping cart quantities, and complete a simulated purchase.

The application operates entirely within the browser without requiring external frameworks, backend services, or database infrastructure.

## Key Features

- Interactive catalog featuring 14 products
- Three product categories: Books, Games, and Handmade Gifts
- Real-time product search
- Dynamic category filtering
- Price sorting in ascending and descending order
- Alphabetical product sorting
- Interactive shopping cart drawer
- Product quantity management
- Individual product removal
- Accurate currency and subtotal calculations
- Wishlist management
- Persistent shopping cart and wishlist using Local Storage
- Simulated checkout experience
- Itemized order confirmation
- Automatically generated order reference
- Real-time shopping cart counter
- Interactive notification messages
- Responsive desktop, tablet, and mobile layouts
- Keyboard-accessible interface
- Reduced-motion accessibility support

## Shopping Experience

### Product Discovery

Customers can explore the complete catalog using real-time search, category filters, alphabetical sorting, and price-based sorting.

### Wishlist

Products can be saved to a personal wishlist for future consideration. Saved items remain available across browser sessions through Local Storage.

### Shopping Cart

The interactive shopping cart allows customers to add products, adjust quantities, remove individual items, and view dynamically calculated subtotals.

### Checkout

The simulated checkout generates an itemized order confirmation containing purchased products, quantities, total cost, and a unique order reference.

The checkout is designed for demonstration purposes and does not process real payments or collect personal information.

## Technology Stack

| Technology        | Purpose                                 |
| ----------------- | --------------------------------------- |
| HTML5             | Semantic application structure          |
| CSS3              | Visual design, styling, and transitions |
| JavaScript (ES6+) | Application logic and state management  |
| CSS Grid          | Responsive product layouts              |
| Flexbox           | Component alignment and navigation      |
| Local Storage API | Persistent cart and wishlist data       |
| DOM API           | Dynamic rendering and user interactions |
| Intl.NumberFormat | Currency formatting                     |
| GitHub Pages      | Static application hosting              |

## Application Architecture

The application follows a lightweight, client-side architecture with separate layers for presentation, styling, and business logic.

```text
User Interaction
       |
       v
Event Handling
       |
       v
Application Logic
       |
       +------------------+
       |                  |
       v                  v
State Management     Product Catalog
       |
       v
Local Storage
       |
       v
Dynamic UI Rendering
```

## Engineering Highlights

- Data-driven product catalog with centralized product definitions.
- Integer-based currency calculations to avoid floating-point pricing inaccuracies.
- Dynamic product rendering using JavaScript array transformations.
- Real-time cart and wishlist state management.
- Event delegation for dynamically generated interface elements.
- Persistent browser storage with saved-data validation.
- Defensive handling of invalid product identifiers and quantities.
- Graceful fallback when browser storage is unavailable.
- Combined search, category filtering, and sorting functionality.
- Native HTML dialog components for shopping cart and order confirmation.
- Responsive layouts using CSS Grid, Flexbox, and media queries.
- Keyboard navigation, accessible labels, and visible focus indicators.
- Reduced-motion support for user accessibility preferences.
- Dependency-free implementation without external frameworks or build tools.

## Project Structure

```text
KidzWorld-Ecommerce-Store/
├── assets/
│   ├── Product images
│   ├── Brand logo
│   ├── Storefront banner
│   └── Interface icons
├── index.html
├── style.css
├── app.js
└── README.md
```

## Deployment

KidzWorld is a lightweight static web application designed for GitHub Pages hosting.

- **Hosting Platform:** GitHub Pages
- **Application Type:** Client-Side Web Application
- **Entry Point:** index.html
- **Live Application:** [KidzWorld E-Commerce Store](https://saloni-1919.github.io/KidzWorld-Ecommerce-Store/)

**Topics:** `software-engineering`, `frontend`, `ecommerce`, `javascript`, `html5`, `css3`, `web-development`, `responsive-design`, `shopping-cart`, `local-storage`, `dom-manipulation`, `state-management`, `ui-ux`

## Acknowledgments

Based on the original Kalvium KidzWorld educational project.

The original branding and product assets are credited to their respective creators.

## Author

**Saloni Nathani | Kalvian**

- [GitHub](https://github.com/saloni-1919)
- [LinkedIn](https://www.linkedin.com/in/saloninathani)
- [Portfolio](https://saloni-1919.github.io/saloni-portfolio/)
