# NovaCart

**NovaCart** is a portfolio-grade full-stack e-commerce application built with **Spring Boot 3** and **React 18**. It demonstrates production-style architecture, JWT authentication, role-based authorization, and a modern Apple/Stripe-inspired UI — without unnecessary enterprise complexity.

![Tech Stack](https://img.shields.io/badge/Java-17-orange) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green) ![React](https://img.shields.io/badge/React-18-blue) ![MySQL](https://img.shields.io/badge/MySQL-8-blue)

---

## Features

| Module | Capabilities |
|--------|-------------|
| **Auth** | Register, Login, JWT + Refresh Token, Forgot/Reset Password |
| **Products** | Catalog, Search, Filter, Sort, Pagination, Reviews |
| **Cart** | Add/Update/Remove, Save for Later |
| **Wishlist** | Add, Remove, Move to Cart |
| **Checkout** | Address, Coupons, Tax, Mock Payment |
| **Orders** | Place Order, History, Status Tracking |
| **Admin** | Dashboard Stats, User Management, Product CRUD |
| **UI** | Tailwind CSS, Dark Mode, Glassmorphism, Framer Motion |

---

## Tech Stack

### Backend
- Java 17, Spring Boot 3.2, Spring Security, JWT
- Hibernate/JPA, MySQL, Swagger/OpenAPI
- Layered: Controller → Service → Repository → Entity

### Frontend
- React 18, Vite, React Router, Axios
- Tailwind CSS v4, Framer Motion, React Icons
- Shadcn-inspired UI components

---

## Project Structure

```
smartkart-main/
├── backend/                          # Spring Boot API
│   └── src/main/java/com/novacart/
│       ├── controller/               # REST endpoints
│       ├── service/                  # Business logic
│       ├── repository/               # JPA repositories
│       ├── entity/                   # JPA entities
│       ├── dto/                      # Request/Response DTOs
│       ├── security/                 # JWT & Security config
│       ├── exception/                # Global exception handler
│       ├── mapper/                   # Entity ↔ DTO mapping
│       └── config/                   # Swagger, Data seeding
├── src/                              # React frontend
│   ├── components/
│   │   ├── ui/                       # Button, Card, Input, Badge
│   │   ├── layout/                   # Navbar, Footer, Layout
│   │   ├── home/                     # Hero, Testimonials
│   │   └── product/                  # ProductCard
│   ├── pages/                        # Route pages
│   ├── context/                      # Auth & Theme providers
│   └── lib/                          # API client & utilities
└── docs/                             # Architecture & interview guide
```

---

## Getting Started

### Prerequisites
- Java 17+, Maven 3.8+
- Node.js 18+
- MySQL 8+ (or use H2 dev profile)

### Backend

```bash
cd backend

# Option A: MySQL (update credentials in application.properties)
mvn spring-boot:run

# Option B: H2 in-memory (no MySQL required)
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

API runs at **http://localhost:8081**

- Swagger UI: http://localhost:8081/swagger-ui.html
- H2 Console (dev): http://localhost:8081/h2-console

### Frontend

```bash
npm install
npm run dev
```

App runs at **http://localhost:5173**

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@novacart.com | admin123 |
| User | demo@novacart.com | demo123 |

### Coupon Codes
- `WELCOME10` — 10% off (min ₹500)
- `FLASH20` — 20% off (min ₹2000)

---

## API Documentation

Full interactive docs: **http://localhost:8081/swagger-ui.html**

Key endpoints:

```
POST   /api/auth/register|login|refresh|forgot-password|reset-password
GET    /api/products?page&size&sort&direction
GET    /api/products/search?query=
GET    /api/products/featured|trending|flash-deals
GET    /api/categories
GET    /api/cart | POST /api/cart/add/{id}
GET    /api/wishlist | POST /api/wishlist/{id}
POST   /api/orders/checkout
GET    /api/admin/dashboard
```

---

## Database Schema

See [docs/DATABASE.md](docs/DATABASE.md) for ER diagram and table details.

**Core entities:** User, Category, Product, CartItem, Wishlist, Order, OrderItem, Review, Coupon, RefreshToken, PasswordResetToken, Address

---

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for system design diagram.

```
┌─────────────┐     REST/JSON      ┌──────────────────┐
│  React SPA  │ ◄───────────────► │  Spring Boot API  │
│  (Vite)     │     JWT Bearer     │  (Monolith)       │
└─────────────┘                    └────────┬───────────┘
                                          │
                                   ┌──────▼──────┐
                                   │   MySQL     │
                                   └─────────────┘
```

---

## Interview Preparation

See [docs/INTERVIEW_GUIDE.md](docs/INTERVIEW_GUIDE.md) for module-wise design decisions and common interview questions.

---

## Brand Guidelines

| Element | Value |
|---------|-------|
| **Name** | NovaCart |
| **Logo** | Gradient "N" mark + Nova**Cart** wordmark |
| **Primary** | Indigo `#6366f1` → Cyan `#06b6d4` |
| **Typography** | Plus Jakarta Sans (display), Inter (body) |
| **Style** | Clean, glassmorphism, premium SaaS aesthetic |

---

## License

MIT — Portfolio/Educational use.
