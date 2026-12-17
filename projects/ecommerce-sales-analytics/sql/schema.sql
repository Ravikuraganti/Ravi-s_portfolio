-- E-Commerce Sales & Customer Analytics Schema (MySQL 8.0 compatible)

CREATE TABLE customers (
  customer_id     VARCHAR(16) PRIMARY KEY,
  signup_date     DATE NOT NULL,
  region          VARCHAR(20) NOT NULL,
  city_tier       VARCHAR(16) NOT NULL,
  segment         VARCHAR(20) NOT NULL
);

CREATE TABLE products (
  product_id      VARCHAR(16) PRIMARY KEY,
  product_name    VARCHAR(80) NOT NULL,
  category        VARCHAR(40) NOT NULL,
  sub_category    VARCHAR(40) NOT NULL,
  unit_price      DECIMAL(10,2) NOT NULL,
  unit_cost       DECIMAL(10,2) NOT NULL
);

CREATE TABLE orders (
  order_id        VARCHAR(16) PRIMARY KEY,
  customer_id     VARCHAR(16) NOT NULL,
  order_date      DATE NOT NULL,
  region          VARCHAR(20) NOT NULL,
  channel         VARCHAR(24) NOT NULL,
  order_status    VARCHAR(20) NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE order_items (
  item_id         INT PRIMARY KEY,
  order_id        VARCHAR(16) NOT NULL,
  product_id      VARCHAR(16) NOT NULL,
  quantity        INT NOT NULL,
  unit_price      DECIMAL(10,2) NOT NULL,
  discount_pct    DECIMAL(5,2) NOT NULL,
  revenue         DECIMAL(12,2) NOT NULL,
  cost            DECIMAL(12,2) NOT NULL,
  profit          DECIMAL(12,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(order_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);
