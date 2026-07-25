# NovaCart Architecture

## System Overview

NovaCart follows a **monolithic layered architecture** — intentionally simple for interview clarity while demonstrating production patterns.

```mermaid
flowchart TB
    subgraph Client
        A[React SPA]
    end
    subgraph Backend["Spring Boot Monolith"]
        B[Controllers]
        C[Services]
        D[Repositories]
        E[JPA Entities]
        F[Security Filter]
    end
    subgraph Data
        G[(MySQL)]
    end
    A -->|HTTPS REST + JWT| F
    F --> B
    B --> C
    C --> D
    D --> E
    E --> G
```

## Layer Responsibilities

| Layer | Responsibility |
|-------|----------------|
| **Controller** | HTTP mapping, validation, auth annotations |
| **Service** | Business logic, transactions, orchestration |
| **Repository** | Data access via Spring Data JPA |
| **Entity** | Database mapping, relationships |
| **DTO** | API contract — never expose entities directly |
| **Security** | JWT filter, RBAC, password encoding |

## Authentication Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant A as AuthController
    participant S as AuthService
    participant DB as Database
    C->>A: POST /login
    A->>S: authenticate
    S->>DB: validate user
    S->>DB: save refresh token
    S-->>C: accessToken + refreshToken
    C->>A: API call with Bearer token
    Note over C,A: On 403, client calls /refresh
```

## Security Model

- **Stateless JWT** — No server-side sessions
- **Access token** — 15 min expiry
- **Refresh token** — 7 days, stored in DB for revocation
- **RBAC** — `@PreAuthorize` + URL-based rules for ADMIN routes
- **BCrypt** — Password hashing
- **JPA** — Parameterized queries (SQL injection protection)

## Why Monolith?

For a fresher/associate portfolio:
- Easier to explain in interviews
- Single deployable unit
- No distributed system complexity
- Demonstrates core skills without over-engineering

## Scalability Path (Interview Talking Point)

If asked "how would you scale this?":
1. Add Redis for session/cache (not needed now)
2. CDN for product images
3. Read replicas for product catalog
4. Extract payment service later (only when needed)

**Do not implement these prematurely** — interviewers value knowing when NOT to add complexity.
