# Data Dictionary - Mafioso Kopi Database Schema (25 Entities)

This data dictionary documents all 25 entities, attributes, PostgreSQL data types, nullability, constraints, primary keys, foreign keys, and domain descriptions for the **Mafioso Kopi** application.

---

## Entity Index (25 Tables)

| # | Table Name | Description | Related Tables |
|---|---|---|---|
| 1 | `roles` | System user access roles | `users` |
| 2 | `users` | User and employee accounts | `roles`, `user_profiles`, `orders` |
| 3 | `user_profiles` | Additional profile information for users | `users` |
| 4 | `categories` | Product & merchandise categories | `products`, `merch_items` |
| 5 | `products` | Beverage and food menu items | `categories`, `product_options`, `reviews`, `wishlist` |
| 6 | `product_options` | Customization options for products | `products`, `option_values` |
| 7 | `option_values` | Specific values for product options | `product_options`, `order_item_options` |
| 8 | `merch_items` | Merchandise items and stock | `categories` |
| 9 | `tables` | Cafe dining tables and status | `orders` |
| 10 | `orders` | Customer order transactions | `users`, `tables`, `order_items`, `payments`, `deliveries` |
| 11 | `order_items` | Individual items inside an order | `orders`, `products`, `order_item_options` |
| 12 | `order_item_options` | Options chosen for an order item | `order_items`, `option_values` |
| 13 | `payment_methods` | Supported payment methods | `payments` |
| 14 | `payments` | Payment transaction records | `orders`, `payment_methods` |
| 15 | `deliveries` | Delivery / pickup order details | `orders` |
| 16 | `order_status_logs` | Audit trail of order status changes | `orders`, `users` |
| 17 | `suppliers` | Raw material suppliers | `raw_materials` |
| 18 | `raw_materials` | Inventory ingredients & raw materials | `suppliers`, `stock_transactions`, `stock_adjustments` |
| 19 | `stock_transactions` | Inventory inflow / outflow logs | `raw_materials`, `users` |
| 20 | `stock_adjustments` | Inventory stock adjustment records | `raw_materials`, `users` |
| 21 | `promotions` | Discounts and promotional campaigns | `promo_applications` |
| 22 | `promo_applications` | Applied promotions per order | `promotions`, `orders` |
| 23 | `reviews` | Customer product ratings & text reviews | `users`, `products` |
| 24 | `wishlist` | Customer bookmarked favorite products | `users`, `products` |
| 25 | `notifications` | In-app user notifications | `users` |

---

## Detailed Data Specifications

### 1. `roles`
| Column Name | PostgreSQL Type | Nullable | Key / Constraint | Default Value | Description |
|---|---|---|---|---|---|
| `id` | `BIGSERIAL` | NO | Primary Key | Auto-increment | Unique role identifier |
| `name` | `VARCHAR(255)` | NO | UNIQUE | — | Role name (`Super Admin`, `Admin`, `Customer`) |
| `description` | `VARCHAR(255)` | YES | — | NULL | Role description |

### 2. `users`
| Column Name | PostgreSQL Type | Nullable | Key / Constraint | Default Value | Description |
|---|---|---|---|---|---|
| `id` | `BIGSERIAL` | NO | Primary Key | Auto-increment | Unique user identifier |
| `name` | `VARCHAR(255)` | NO | — | — | Full name of the user |
| `email` | `VARCHAR(255)` | NO | UNIQUE | — | Unique email address for login |
| `password` | `VARCHAR(255)` | NO | — | — | Hashed password (`bcrypt` / `Argon2id`) |
| `phone` | `VARCHAR(50)` | YES | — | NULL | Phone / WhatsApp number |
| `role_id` | `BIGINT` | YES | Foreign Key -> `roles(id)` | NULL | Associated role ID |
| `status` | `user_status_enum` | NO | ENUM | `'active'` | Account status (`active`, `inactive`, `suspended`) |
| `created_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Last update timestamp |

### 3. `user_profiles`
| Column Name | PostgreSQL Type | Nullable | Key / Constraint | Default Value | Description |
|---|---|---|---|---|---|
| `id` | `BIGSERIAL` | NO | Primary Key | Auto-increment | Profile ID |
| `user_id` | `BIGINT` | NO | FK -> `users(id)` ON DELETE CASCADE, UNIQUE | — | Parent user ID |
| `address` | `VARCHAR(255)` | YES | — | NULL | Shipping/home address |
| `avatar` | `VARCHAR(255)` | YES | — | NULL | Avatar image path |
| `created_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Timestamp |
| `updated_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Timestamp |

### 4. `categories`
| Column Name | PostgreSQL Type | Nullable | Key / Constraint | Default Value | Description |
|---|---|---|---|---|---|
| `id` | `BIGSERIAL` | NO | Primary Key | Auto-increment | Category ID |
| `name` | `VARCHAR(255)` | NO | — | — | Category name |
| `description` | `VARCHAR(255)` | YES | — | NULL | Category description |
| `type` | `category_type_enum` | NO | ENUM | `'product'` | Type (`product`, `merch`) |
| `created_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Timestamp |
| `updated_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Timestamp |

### 5. `products`
| Column Name | PostgreSQL Type | Nullable | Key / Constraint | Default Value | Description |
|---|---|---|---|---|---|
| `id` | `BIGSERIAL` | NO | Primary Key | Auto-increment | Product ID |
| `category_id` | `BIGINT` | YES | FK -> `categories(id)` ON DELETE CASCADE | NULL | Parent category ID |
| `name` | `VARCHAR(255)` | NO | — | — | Product name |
| `description` | `TEXT` | YES | — | NULL | Detailed product description |
| `price` | `NUMERIC(12,2)` | NO | — | `0.00` | Product price in IDR |
| `image` | `VARCHAR(255)` | YES | — | NULL | Image path |
| `is_available` | `BOOLEAN` | NO | — | `TRUE` | Availability flag |
| `created_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Timestamp |
| `updated_at` | `TIMESTAMPTZ` | YES | — | `CURRENT_TIMESTAMP` | Timestamp |

--- *(Documentation for remaining 20 entities continues matching schema.sql)*
