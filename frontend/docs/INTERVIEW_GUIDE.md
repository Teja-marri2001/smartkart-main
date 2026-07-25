# NovaCart Interview Guide

Use this guide to explain design decisions confidently in technical interviews.

---

## 1. Authentication Module

### Design Decisions
- **JWT access + refresh tokens** — Short-lived access (15 min) limits exposure; refresh token in DB allows revocation on password reset.
- **Mock email for forgot password** — Logs reset URL to console; production would use SendGrid/SES.
- **BCrypt for passwords** — Industry standard, adaptive cost factor.

### Common Questions

**Q: Why JWT instead of sessions?**
> JWT is stateless — scales horizontally without session store. For this app size, either works; JWT demonstrates modern SPA patterns.

**Q: Where is the refresh token stored?**
> Server-side in `refresh_tokens` table. Client stores both tokens in localStorage. On password reset, all refresh tokens for that user are deleted.

**Q: How do you prevent SQL injection?**
> JPA/Hibernate uses parameterized queries. No string concatenation in SQL.

---

## 2. Product Module

### Design Decisions
- **Pagination via Spring Pageable** — Prevents loading entire catalog.
- **Category as entity** — Normalized design vs free-text string.
- **Denormalized rating** — Updated when review added; trade-off: slight inconsistency risk vs read performance.

### Common Questions

**Q: How does search work?**
> JPQL query with LIKE on name, description, brand. Production would use Elasticsearch for fuzzy search.

**Q: Why DTO pattern?**
> Decouples API contract from entity structure. Prevents exposing internal fields (password, lazy collections).

---

## 3. Cart & Checkout

### Design Decisions
- **Save for Later** — Boolean flag on CartItem, same table.
- **Stock validation** — Checked at add-to-cart and checkout.
- **Price snapshot on OrderItem** — Historical accuracy if prices change.
- **Tax 10% + ₹49 delivery** — Configurable constants in OrderService.

### Common Questions

**Q: How do you handle concurrent stock issues?**
> Current: validate at checkout. Production: pessimistic locking or atomic `UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty >= 1`.

**Q: Why mock payment?**
> Payment gateways (Razorpay/Stripe) add external dependency. Mock flow demonstrates order creation logic cleanly.

---

## 4. Order Management

### Status Flow
```
PENDING → CONFIRMED → SHIPPED → DELIVERED
```

Admin can update via `PATCH /api/admin/orders/{id}/status`.

---

## 5. Admin Dashboard

### Design Decisions
- **Role.ADMIN enforced** — URL matcher + `@PreAuthorize` on admin controller.
- **Dashboard aggregates** — COUNT queries + SUM for revenue.

---

## 6. Frontend Architecture

### Design Decisions
- **Context for Auth/Theme** — Simple state without Redux overhead.
- **Axios interceptors** — Auto-attach JWT, auto-refresh on 403.
- **Protected routes** — Wrapper component redirects unauthenticated users.
- **Tailwind + custom UI** — Shadcn-inspired components without CLI dependency.

### Common Questions

**Q: Why not Redux?**
> App state is moderate. Context + local state is sufficient and easier to explain.

**Q: How does dark mode work?**
> CSS class on `<html>`, persisted in localStorage, Tailwind `dark:` variants.

---

## 7. Best Practices Demonstrated

- ✅ Layered architecture (Controller → Service → Repository)
- ✅ Global exception handling with consistent error format
- ✅ Input validation (`@Valid`, Jakarta Bean Validation)
- ✅ Swagger/OpenAPI documentation
- ✅ Database indexes on foreign keys and search columns
- ✅ Transaction boundaries (`@Transactional` on write operations)
- ✅ Separation of concerns (no business logic in controllers)
- ✅ CORS configured for frontend origin only

---

## 8. Sample Elevator Pitch (30 seconds)

> "NovaCart is a full-stack e-commerce app I built with Spring Boot and React. It uses JWT authentication with refresh tokens, role-based admin access, and a layered backend with DTOs and global exception handling. The frontend has a modern responsive UI with dark mode, product search, cart, wishlist, checkout with coupons, and an admin dashboard. I kept it as a monolith intentionally — it's interview-friendly and demonstrates real business logic without unnecessary microservices complexity."

---

## 9. Improvements You Could Mention (If Asked)

1. Unit tests with JUnit + Mockito
2. Integration tests with Testcontainers
3. Image upload to S3/Cloudinary
4. Email service for password reset
5. Redis caching for product catalog
6. Rate limiting on auth endpoints

Acknowledging gaps shows maturity — you don't need to implement all of them.
