# Phase 5: Project Development & UAT

**Project Name:** ShopSmart – Digital Grocery Web Application
**Team ID:** LTVIP2026TMIDS87692

## User Acceptance Testing (UAT) Sign-off

| Test Case | Step Description | Expected Result | Pass/Fail |
| --- | --- | --- | --- |
| **Authentication** | User registers using email/password. | New user created in MongoDB; User logged into session via JWT. | PASS |
| **Product Discovery** | Filter products by 'Vegetables' and 'Under ₹500'. | Only products matching criteria render on page. | PASS |
| **Search Bar** | Search for 'Milk'. | All products containing string 'Milk' render dynamically. | PASS |
| **Cart Operations** | Add product -> Increase qty to 3 -> Check Total. | Total updates live matching `(Price - Discount) * Qty`. | PASS |
| **Checkout Flow** | Fill generic address form -> Select 'COD'. | HTTP POST creates unique document in `Orders` schema. Cart empties. | PASS |
| **Admin Operations** | Click 'Delete' button on product listing. | Product removed from UI and MongoDB Atlas cluster. | PASS |
| **Admin Analytics** | Check Sales Summary Revenue. | Validates total sum of all non-cancelled orders accurately. | PASS |

> **Final Verification:** Project executed and fully completed to spec on locally configured dev environment. All systems nominal.
