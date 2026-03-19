-- Database Migration: Create Core Tables
-- Run this in Supabase SQL Editor
-- Updated: March 17, 2026

-- ============================================
-- 1. CATEGORIES TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id),
    image_url TEXT,
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
    ('T-Shirts', 't-shirts', 'Premium custom t-shirts', 1),
    ('Polos', 'polos', 'Custom polo shirts', 2),
    ('Sweatshirts', 'sweatshirts', 'Custom sweatshirts and hoodies', 3),
    ('Headwear', 'headwear', 'Caps, beanies, and headwear', 4),
    ('Bags', 'bags', 'Custom bags and totes', 5),
    ('Outerwear', 'outerwear', 'Jackets and outerwear', 6),
    ('Accessories', 'accessories', 'Various accessories', 7),
    ('Workwear', 'workwear', 'Work and safety apparel', 8)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- 2. VENDORS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS vendors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    logo_url TEXT,
    website TEXT,
    contact_email TEXT,
    type TEXT DEFAULT 'wholesale', -- wholesale, decorated_ship, hybrid
    payment_terms TEXT,
    lead_time_days INT DEFAULT 7,
    minimum_order DECIMAL(10,2),
    api_enabled BOOLEAN DEFAULT false,
    api_credentials JSONB,
    is_active BOOLEAN DEFAULT true,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed SS Activewear as first vendor
INSERT INTO vendors (name, slug, website, type, payment_terms, lead_time_days, api_enabled) VALUES
    ('SS Activewear', 'ss-activewear', 'https://ssactivewear.com', 'decorated_ship', 'Net 30', 5, true)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- 3. DECORATION METHODS (Standardized)
-- ============================================

CREATE TABLE IF NOT EXISTS decoration_methods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL, -- what customers see
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    base_price DECIMAL(10,2),
    min_quantity INT DEFAULT 1,
    is_active BOOLEAN DEFAULT true,
    sort_order INT DEFAULT 0,
    icon TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed standard decoration methods
INSERT INTO decoration_methods (customer_name, slug, description, base_price, sort_order, icon) VALUES
    ('Full Color', 'full-color', 'All-over full color printing', 15.00, 1, '🎨'),
    ('Embroidery', 'embroidery', 'High-quality stitched embroidery', 12.00, 2, '🧵'),
    ('Screen Print', 'screen-print', 'Classic screen printed design', 8.00, 3, '🖨️'),
    ('DTF', 'dtf', 'Direct to Film printing', 10.00, 4, '📸'),
    ('DTG', 'dtg', 'Direct to Garment digital print', 10.00, 5, '🖊️'),
    ('Sublimation', 'sublimation', 'Full sublimation printing', 15.00, 6, '🌈'),
    ('No Decoration', 'blank', 'Plain blank product', 0, 0, '⬜')
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- 4. PRODUCTS TABLE (Extended)
-- ============================================

ALTER TABLE products ADD COLUMN IF NOT EXISTS vendor_id UUID REFERENCES vendors(id);
ALTER TABLE products ADD COLUMN IF NOT EXISTS style_id TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS source_type TEXT DEFAULT 'self_decorated'; -- vendor_decorated, self_decorated, blank_only
ALTER TABLE products ADD NOT EXISTS default_decoration TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT false;
ALTER TABLE products ADD COLUMN IF NOT EXISTS is_bestseller BOOLEAN DEFAULT false;

-- ============================================
-- 5. PRODUCT PRICING (Tiered)
-- ============================================

CREATE TABLE IF NOT EXISTS product_pricing (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    pricing_type TEXT NOT NULL, -- blank, decorated
    decoration_method_id UUID REFERENCES decoration_methods(id),
    min_quantity INT NOT NULL,
    max_quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    cost DECIMAL(10,2),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(product_id, pricing_type, min_quantity)
);

-- ============================================
-- 6. CUSTOMERS (B2C)
-- ============================================

CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    default_address JSONB,
    is_newsletter BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    total_orders INT DEFAULT 0,
    total_spent DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 7. ORDERS (B2C)
-- ============================================

CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number TEXT UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id),
    status TEXT DEFAULT 'pending', -- pending, processing, shipped, delivered, cancelled
    items_subtotal DECIMAL(10,2),
    shipping_cost DECIMAL(10,2),
    tax DECIMAL(10,2),
    discount DECIMAL(10,2),
    total DECIMAL(10,2),
    shipping_address JSONB,
    billing_address JSONB,
    shipping_method TEXT,
    tracking_number TEXT,
    shipped_at TIMESTAMP WITH TIME ZONE,
    payment_method TEXT,
    payment_status TEXT DEFAULT 'pending',
    stripe_payment_id TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- 8. ORDER ITEMS
-- ============================================

CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    variant_id UUID,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    line_total DECIMAL(10,2) NOT NULL,
    decoration_method TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 9. PURCHASE ORDERS (PO System)
-- ============================================

CREATE TABLE IF NOT EXISTS purchase_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    po_number TEXT UNIQUE NOT NULL,
    vendor_id UUID REFERENCES vendors(id),
    status TEXT DEFAULT 'draft', -- draft, pending, sent, acknowledged, partial, received, cancelled
    type TEXT DEFAULT 'inventory', -- inventory, fulfillment
    source_order_id UUID,
    in_hand_date DATE,
    expected_date DATE,
    received_date DATE,
    subtotal DECIMAL(10,2),
    shipping_cost DECIMAL(10,2),
    tax DECIMAL(10,2),
    total DECIMAL(10,2),
    margin_percent DECIMAL(5,2),
    needs_approval BOOLEAN DEFAULT false,
    approved_by UUID,
    approved_at TIMESTAMP WITH TIME ZONE,
    rush_order BOOLEAN DEFAULT false,
    continental_us BOOLEAN DEFAULT true,
    notes TEXT,
    internal_notes TEXT,
    version INT DEFAULT 1,
    generated_by TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    finalized_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- 10. PURCHASE ORDER ITEMS
-- ============================================

CREATE TABLE IF NOT EXISTS purchase_order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    purchase_order_id UUID REFERENCES purchase_orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    variant_id UUID,
    quantity INT NOT NULL,
    unit_cost DECIMAL(10,2),
    unit_price DECIMAL(10,2),
    line_total DECIMAL(10,2),
    decoration_method_id UUID,
    vendor_decoration_spec TEXT,
    decoration_details TEXT,
    artwork_url TEXT,
    artwork_notes TEXT,
    quantity_received INT DEFAULT 0,
    is_received BOOLEAN DEFAULT false,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 11. USERS (Admin)
-- ============================================

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'staff', -- admin, manager, staff
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_vendor ON products(vendor_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);

CREATE INDEX IF NOT EXISTS idx_pricing_product ON product_pricing(product_id);
CREATE INDEX IF NOT EXISTS idx_pricing_qty ON product_pricing(min_quantity, max_quantity);

CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_date ON orders(created_at);

CREATE INDEX IF NOT EXISTS idx_purchase_orders_vendor ON purchase_orders(vendor_id);
CREATE INDEX IF NOT EXISTS idx_purchase_orders_status ON purchase_orders(status);

-- ============================================
-- ROW LEVEL SECURITY (Optional - enable as needed)
-- ============================================

-- Enable RLS on sensitive tables
-- ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies as needed
-- CREATE POLICY "Customers can view own data" ON customers FOR SELECT USING (auth.uid() = id);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Auto-generate order number
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
    next_num INT;
    order_text TEXT;
BEGIN
    SELECT COALESCE(MAX(CAST(SUBSTRING(order_number FROM 7) AS INT)), 0) + 1 INTO next_num
    FROM orders
    WHERE order_number LIKE 'ORD-%';
    
    order_text := 'ORD-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(next_num::TEXT, 4, '0');
    RETURN order_text;
END;
$$ LANGUAGE plpgsql;

-- Auto-generate PO number
CREATE OR REPLACE FUNCTION generate_po_number()
RETURNS TEXT AS $$
DECLARE
    next_num INT;
    po_text TEXT;
BEGIN
    SELECT COALESCE(MAX(CAST(SUBSTRING(po_number FROM 7) AS INT)), 0) + 1 INTO next_num
    FROM purchase_orders
    WHERE po_number LIKE 'PO-%';
    
    po_text := 'PO-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(next_num::TEXT, 4, '0');
    RETURN po_text;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- DONE
-- ============================================

SELECT 'Database migration complete!' as status;
