# Phase 2: Requirement Analysis

**Project Name:** ShopSmart – Digital Grocery Web Application
**Team ID:** LTVIP2026TMIDS87692

## Functional Requirements
1. **User Authentication:** Registration and Login mechanism using JWT.
2. **Product Catalog:** Users should be able to view products, filter by price range and categories.
3. **Shopping Cart:** Users should be able to add products to their cart, change quantities, and see dynamic price totals.
4. **Checkout System:** Support for secure checkout (Stripe/COD interfaces).
5. **Admin Dashboard:** Admins can view total user counts, active products, active orders, and a calculated Total Revenue system. Admins can also physically delete products.

## Non-Functional Requirements
1. **Performance:** Backend data fetching must be optimized (e.g. Mongoose indexing).
2. **Security:** Passwords must be hashed using bcrypt. Middleware must protect API routes.
3. **Responsiveness:** UI must scale seamlessly across devices using CSS flexbox/grids.
