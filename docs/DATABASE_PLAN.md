# Database Planning - A to Z (Final)

## Logic Supply Co. - Complete Database Architecture

**Mode:** B2C Website + PO System for Vendor Orders
**Updated:** March 17, 2026

---

## KEY CONCEPT: Customer-Facing vs Vendor-Facing

```
CUSTOMER SEES:              VENDOR PO SHOWS:
─────────────────           ─────────────────
"Full Color"         →     "UV Direct-to-Film (UV DTF)"
                         →     or "Full Color Digital Process"
                         →     or "All-Over Print (AOP)"

"Embroidery"         →     "Embroidery - Standard 10K Stitch"
                         →     or "3D Puff Embroidery"

"Screen Print"       →     "Screen Print - 1-6 Color"
                         →     or "Plastisol Ink"
```

**We standardize for customers. We send detailed specs to vendors.**

---

## 1. B2C TABLES (Website)

### 1.1 Customers
```
customers
├── id (UUID, PK)
├── email (TEXT, UNIQUE)
├── password_hash (TEXT)
├── first_name (TEXT)
├── last_name (TEXT)
├── phone (TEXT)
├── default_address (JSONB)
├── is_newsletter (BOOLEAN)
├── is_active (BOOLEAN)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

---

### 1.2 Orders (B2C)
```
orders
├── id (UUID, PK)
├── order_number (TEXT, UNIQUE)
├── customer_id (UUID, FK)
├── status (TEXT) - pending, processing, shipped, delivered, cancelled
├── total (DECIMAL)
├── shipping_cost (DECIMAL)
├── tax (DECIMAL)
├── shipping_address (JSONB)
├── tracking_number (TEXT)
├── shipped_at (TIMESTAMP)
├── created_at (TIMESTAMP)
└── completed_at (TIMESTAMP)
```

---

### 1.3 Order Items
```
order_items
├── id (UUID, PK)
├── order_id (UUID, FK)
├── product_id (UUID, FK)
├── variant_id (UUID, FK)
├── quantity (INT)
├── unit_price (DECIMAL)
├── line_total (DECIMAL)
├── decoration_method (TEXT) - customer-facing name
├── created_at (TIMESTAMP)
```

---

## 2. DECORATION METHODS (Standardized)

### 2.1 Customer-Facing Methods
*What customers see (simplified)*

```
decoration_methods
├── id (UUID, PK)
├── customer_name (TEXT) - "Full Color", "Embroidery", "Screen Print"
├── slug (TEXT) - "full-color", "embroidery"
├── description (TEXT) - customer-friendly explanation
├── base_price (DECIMAL) - starting price
├── min_quantity (INT)
├── is_active (BOOLEAN)
├── sort_order (INT)
└── icon (TEXT) - emoji or icon name
```

**Customer-Facing Names (Standardized):**
| Customer Name | Description |
|--------------|-------------|
| Full Color | All-over full color printing |
| Embroidery | High-quality stitched embroidery |
| Screen Print | Classic screen printed design |
| DTF | Direct to Film printing |
| DTG | Direct to Garment digital print |
| Sublimation | Full sublimation printing |

---

### 2.2 Vendor Decoration Specs
*Detailed specs for each vendor*

```
vendor_decoration_specs
├── id (UUID, PK)
├── vendor_id (UUID, FK)
├── decoration_method_id (UUID, FK) - links to standardized
│
├── vendor_name (TEXT) - what VENDOR calls it
├── vendor_code (TEXT) - vendor's internal code
├── detailed_specs (TEXT) - exact requirements
│
├── setup_cost (DECIMAL)
├── per_item_cost (DECIMAL)
├── minimum_quantity (INT)
├── turnaround_days (INT)
├── is_available (BOOLEAN)
└── notes (TEXT)
```

**Example for SS Activewear:**
```
Standard Method: "Full Color"
Vendor: SS Activewear
Vendor Name: "All-Over Print (AOP)"
Vendor Code: "AOP-FC"
Detailed Specs: "Full coverage printing, 100% polyester required,
                minimum 12 pieces, 2-3 week turnaround"
Cost: $8.00/setup + $12.00/item
```

---

## 3. VENDORS

### 3.1 Vendors
```
vendors
├── id (UUID, PK)
├── name (TEXT) - "SS Activewear", "SanMar"
├── slug (TEXT)
├── logo_url (TEXT)
├── website (TEXT)
├── contact_email (TEXT)
├── type (TEXT)
│   # wholesale = blank products
│   # decorated_ship = vendor decorates and ships
│   # hybrid = both options
├── payment_terms (TEXT)
├── lead_time_days (INT)
├── minimum_order (DECIMAL)
├── api_enabled (BOOLEAN)
├── api_credentials (JSONB)
├── is_active (BOOLEAN)
├── notes (TEXT)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

---

### 3.2 Vendor Decoration Options
*What each vendor offers*

```
vendor_decorations
├── id (UUID, PK)
├── vendor_id (UUID, FK)
├── decoration_method_id (UUID, FK)
├── vendor_decoration_name (TEXT)
├── is_available (BOOLEAN)
├── base_cost (DECIMAL)
├── setup_fee (DECIMAL)
├── min_quantity (INT)
├── turnaround_days (INT)
├── requirements (TEXT) - fabric type, etc.
├── notes (TEXT)
└── created_at (TIMESTAMP)
```

---

## 4. PRODUCTS

### 4.1 Products
```
products
├── id (UUID, PK)
├── name (TEXT)
├── slug (TEXT)
├── description (TEXT)
├── short_description (TEXT)
├── category_id (UUID, FK)
├── vendor_id (UUID, FK)
├── style_id (TEXT)
├── sku (TEXT)
├── upc (TEXT)
│
├── source_type (TEXT)
│   # vendor_decorated = vendor decorates and ships
│   # self_decorated = we decorate
│   # blank_only = plain product
│
├── default_decoration (TEXT) - standardized method
├── is_active (BOOLEAN)
├── is_featured (BOOLEAN)
├── image_url (TEXT)
├── additional_images (JSONB)
├── color_options (JSONB)
├── size_options (JSONB)
├── weight_oz (DECIMAL)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

---

### 4.2 Product Pricing (Tiered)
```
product_pricing
├── id (UUID, PK)
├── product_id (UUID, FK)
│
├── pricing_type (TEXT) - "blank" or "decorated"
├── decoration_method_id (UUID, FK) - standardized method
│
├── min_quantity (INT)
├── max_quantity (INT)
├── unit_price (DECIMAL)
├── cost (DECIMAL)
│
├── is_active (BOOLEAN)
└── created_at (TIMESTAMP)
```

---

### 4.3 Categories
```
categories
├── id (UUID, PK)
├── name (TEXT)
├── slug (TEXT)
├── description (TEXT)
├── parent_id (UUID, FK)
├── image_url (TEXT)
├── sort_order (INT)
├── is_active (BOOLEAN)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

---

## 5. PURCHASE ORDERS (PO System)

### 5.1 Purchase Orders
```
purchase_orders
├── id (UUID, PK)
├── po_number (TEXT, UNIQUE)
├── vendor_id (UUID, FK)
├── status (TEXT) - draft, pending, sent, acknowledged, partial, received
├── type (TEXT) - inventory, fulfillment
├── source_order_id (UUID) - link to B2C order
├── in_hand_date (DATE)
├── expected_date (DATE)
├── received_date (DATE)
├── subtotal (DECIMAL)
├── shipping_cost (DECIMAL)
├── tax (DECIMAL)
├── total (DECIMAL)
├── margin_percent (DECIMAL)
├── needs_approval (BOOLEAN)
├── approved_by (UUID)
├── approved_at (TIMESTAMP)
├── rush_order (BOOLEAN)
├── continental_us (BOOLEAN)
├── notes (TEXT)
├── internal_notes (TEXT)
├── version (INT)
├── generated_by (TEXT)
├── created_at (TIMESTAMP)
├── updated_at (TIMESTAMP)
└── finalized_at (TIMESTAMP)
```

---

### 5.2 Purchase Order Items
```
purchase_order_items
├── id (UUID, PK)
├── purchase_order_id (UUID, FK)
├── product_id (UUID, FK)
├── variant_id (UUID, FK)
├── quantity (INT)
├── unit_cost (DECIMAL)
├── unit_price (DECIMAL)
├── line_total (DECIMAL)
│
├── decoration_method_id (UUID, FK) - standardized
├── vendor_decoration_spec_id (UUID, FK) - vendor's specific method
├── decoration_details (TEXT) - exact specs for vendor
├── artwork_url (TEXT)
├── artwork_notes (TEXT)
│
├── quantity_received (INT)
├── is_received (BOOLEAN)
├── notes (TEXT)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

---

## 6. DECORATION WORKFLOW

### Customer Flow:
```
1. Customer views product
2. System shows decoration options (simplified):
   - "Add Full Color" +$X
   - "Add Embroidery" +$Y
   - "No Decoration" $base_price
3. Customer selects option
4. Order placed with "Full Color" (customer-facing)
```

### PO Generation (for vendor):
```
1. System looks up product's vendor
2. Finds vendor's specific decoration spec:
   - Standard: "Full Color"
   - Vendor: SS Activewear
   - Vendor Name: "All-Over Print (AOP)"
   - Detailed Specs: "100% polyester, min 12, 2-3 weeks"
3. PO generated with EXACT vendor requirements
4. Sent to vendor with all details
```

---

## 7. SUMMARY

### Two Decoration Names:

| Customer Sees | Vendor PO Shows |
|---------------|-----------------|
| Full Color | "All-Over Print (AOP)" + full specs |
| Embroidery | "Embroidery - 10K Stitch" + full specs |
| Screen Print | "Screen Print - Plastisol 6C" + full specs |

### Tables Summary:

**B2C:** customers, orders, order_items  
**Vendors:** vendors, vendor_decorations, vendor_decoration_specs  
**Products:** categories, products, product_pricing  
**Decorations:** decoration_methods (standardized)  
**POs:** purchase_orders, purchase_order_items  
**Admin:** users

---

## IMPLEMENTATION PRIORITY

1. categories
2. vendors
3. decoration_methods (standardized names)
4. products
5. product_pricing
6. customers, orders (B2C)
7. purchase_orders (PO system)

---

Ready to start building? I'll create the tables in Supabase.
