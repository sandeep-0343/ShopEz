# Phase 3: Project Design

**Project Name:** ShopSmart – Digital Grocery Web Application
**Team ID:** LTVIP2026TMIDS87692

## Architecture
ShopSmart utilizes a traditional **Client-Server Architecture**:
- **Frontend (Client):** React.js functional components, modular CSS styles, Context API for state management, Axios for data fetching.
- **Backend (Server):** Node.js runtime, Express.js web framework. Organally decoupled into `models/`, `controllers/`, `routes/`, and `middleware/` folders for scalability.
- **Database:** MongoDB (Atlas Cloud) interfacing via Mongoose Object Data Modeling (ODM).

## Database Schema Design
1. **Users Schema:** Contains `username`, `email` (unique), `password` (hashed), and `usertype` (user/admin).
2. **Products Schema:** Contains `title`, `description`, `price`, `discount`, `category`, and `mainImg`.
3. **Cart Schema:** Contains relational IDs to the `User` and `Product` alongside the desired `quantity`.
4. **Order Schema:** Relates users to an array of processed products along with `totalAmount`, `paymentMethod`, and `orderStatus`.
