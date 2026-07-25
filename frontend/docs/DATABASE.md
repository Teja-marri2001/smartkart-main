# NovaCart Database Design

## Entity Relationship Overview

```mermaid
erDiagram
    USER ||--o{ ADDRESS : has
    USER ||--o{ CART_ITEM : owns
    USER ||--o{ WISHLIST : owns
    USER ||--o{ ORDER : places
    USER ||--o{ REVIEW : writes
    USER ||--o{ REFRESH_TOKEN : has
    CATEGORY ||--o{ PRODUCT : contains
    PRODUCT ||--o{ CART_ITEM : in
    PRODUCT ||--o{ WISHLIST : in
    PRODUCT ||--o{ ORDER_ITEM : in
    PRODUCT ||--o{ REVIEW : has
    ORDER ||--|{ ORDER_ITEM : contains
```

## Tables

### users
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | Auto increment |
| email | VARCHAR UNIQUE | Indexed |
| password | VARCHAR | BCrypt hashed |
| name | VARCHAR | |
| role | ENUM(USER, ADMIN) | |
| enabled | BOOLEAN | Default true |
| created_at | DATETIME | |

### categories
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | |
| name | VARCHAR UNIQUE | |
| slug | VARCHAR UNIQUE | Indexed |
| description | TEXT | |
| image_url | VARCHAR | |

### products
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | |
| name | VARCHAR | Indexed |
| description | TEXT | |
| price | DECIMAL(12,2) | |
| discount | DECIMAL(5,2) | Percentage |
| category_id | BIGINT FK | Indexed |
| brand | VARCHAR | Indexed |
| stock | INT | |
| rating | DECIMAL(3,2) | Denormalized avg |
| review_count | INT | |
| image_url | VARCHAR | |
| is_featured | BOOLEAN | |
| is_trending | BOOLEAN | |
| is_flash_deal | BOOLEAN | |

### cart_items
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | |
| user_id | BIGINT FK | Indexed |
| product_id | BIGINT FK | Unique with user_id |
| quantity | INT | Min 1 |
| saved_for_later | BOOLEAN | |

### wishlist
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | |
| user_id | BIGINT FK | |
| product_id | BIGINT FK | Unique with user_id |
| created_at | DATETIME | |

### orders
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | |
| user_id | BIGINT FK | Indexed |
| status | ENUM | PENDING, CONFIRMED, SHIPPED, DELIVERED |
| subtotal, tax, delivery_fee, discount_amount, total | DECIMAL | |
| coupon_code | VARCHAR | |
| shipping_* | VARCHAR | Address snapshot |

### order_items
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | |
| order_id | BIGINT FK | |
| product_id | BIGINT FK | |
| quantity | INT | |
| price | DECIMAL | Price snapshot at checkout |

### reviews
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT PK | |
| user_id | BIGINT FK | Unique with product_id |
| product_id | BIGINT FK | Indexed |
| rating | INT | 1-5 |
| comment | TEXT | |

## Design Decisions

1. **Price snapshot on OrderItem** — Product prices may change; orders store historical price.
2. **Denormalized rating on Product** — Avoids expensive AVG queries on every product list.
3. **Shipping address on Order** — Snapshot at checkout time, not linked FK (immutable order record).
4. **Unique constraints** — One review per user per product; one cart/wishlist entry per user-product pair.
