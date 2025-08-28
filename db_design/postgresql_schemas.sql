-- PostgreSQL Schema Design for Orders, Inventory, Stock Adjustments, Warehouse Task Management

-- Orders Table
CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL,
    order_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL
);

-- Inventory Table
CREATE TABLE inventory (
    inventory_id SERIAL PRIMARY KEY,
    product_id INT NOT NULL,
    warehouse_id INT NOT NULL,
    quantity INT NOT NULL,
    last_updated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Stock Adjustments Table
CREATE TABLE stock_adjustments (
    adjustment_id SERIAL PRIMARY KEY,
    inventory_id INT NOT NULL,
    adjustment_type VARCHAR(50) NOT NULL,
    adjustment_quantity INT NOT NULL,
    adjustment_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reason TEXT
);

-- Warehouse Tasks Table
CREATE TABLE warehouse_tasks (
    task_id SERIAL PRIMARY KEY,
    warehouse_id INT NOT NULL,
    task_type VARCHAR(50) NOT NULL,
    assigned_to INT,
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- Foreign Key Constraints
ALTER TABLE orders
    ADD CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers(customer_id);

ALTER TABLE inventory
    ADD CONSTRAINT fk_inventory_product FOREIGN KEY (product_id) REFERENCES products(product_id);

ALTER TABLE inventory
    ADD CONSTRAINT fk_inventory_warehouse FOREIGN KEY (warehouse_id) REFERENCES warehouses(warehouse_id);

ALTER TABLE stock_adjustments
    ADD CONSTRAINT fk_stock_adjustments_inventory FOREIGN KEY (inventory_id) REFERENCES inventory(inventory_id);

ALTER TABLE warehouse_tasks
    ADD CONSTRAINT fk_warehouse_tasks_warehouse FOREIGN KEY (warehouse_id) REFERENCES warehouses(warehouse_id);

-- Indexes
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_inventory_product ON inventory(product_id);
CREATE INDEX idx_stock_adjustments_date ON stock_adjustments(adjustment_date);
CREATE INDEX idx_warehouse_tasks_status ON warehouse_tasks(status);

-- Additional schema details and constraints can be added as needed
