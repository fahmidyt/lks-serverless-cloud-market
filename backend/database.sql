CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(50),
  product_id VARCHAR(50),
  quantity INT,
  created_at TIMESTAMP
);

CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255),
  uploaded_at TIMESTAMP
);
