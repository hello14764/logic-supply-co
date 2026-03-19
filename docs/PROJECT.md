# Logic Supply Co.

## Project Overview

- **Project Name:** Logic Supply Co.
- **Type:** E-commerce / Custom Branded Merchandise Retail Website
- **Purpose:** High-performance transactional engine for custom branded merchandise
- **Status:** Planning
- **Philosophy:** "Performance over persuasion" - AI-friendly, scalable, headless architecture

---

## Technical Stack

### Core Framework
- **Frontend:** Next.js 15 (App Router) - gold standard for SEO and speed
- **Database:** Supabase (PostgreSQL) - fast, handles complex pricing logic
- **ORM:** Drizzle or Prisma - structured product data for AI understanding
- **CMS (for Content):** Sanity.io - structured content for product descriptions & marketing copy
- **Hosting:** Vercel

### Vendor Integrations
- **SS Activewear** - Connected (API key in Vercel)
- Additional vendors can be added

### Pricing Engine
- Custom Serverless Function (Node.js)
- Real-time batch pricing based on quantity, decoration method, shipping
- Edge Functions for zero-latency updates

---

## Vendor Integration (Backend Only)

**Important:** Customers NEVER see vendor info. It's purely backend.

- Vendor APIs used for: Product sourcing, inventory, pricing
- Customer-facing: Only "Logic Supply Co." brand
- Products imported from vendors → stored in our database with our pricing

---

## Order & PO System

### The Challenge
- Customer order may contain products from multiple vendors
- Each vendor needs their own Purchase Order (PO)
- Need to split/aggregate orders by vendor

### Database: Orders Table

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  shipping_address JSONB,
  status TEXT DEFAULT 'pending', -- pending, processing, shipped, delivered
  subtotal DECIMAL(10,2),
  service_fee DECIMAL(10,2), -- Logic Box fee
  total DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL,
  vendor_sku TEXT, -- Vendor's SKU
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  decoration_fee DECIMAL(10,2) DEFAULT 0,
  vendor_id TEXT, -- Which vendor this comes from
  vendor_name TEXT,
  total DECIMAL(10,2)
);
```

### PO Generation Logic

When order is placed:
1. Group `order_items` by `vendor_id`
2. For each vendor, generate a PO with:
   - Vendor info
   - All items from that vendor
   - Quantities, SKUs, prices
   - Shipping destination
3. POs stored in database, can be exported/sent to vendors

### Vendor PO View (Admin)
- View all orders
- Filter by vendor
- Generate PO PDFs
- Mark as shipped

---

# THE LOGIC BOX SYSTEM

## The Value Proposition (The "Why")

We frame this NOT as a "packaging fee" but as a **Turnkey Solution**.

- **The Problem:** Bulk orders are a mess to distribute
- **The Logic:** Your time is worth more than folding shirts and taping boxes
- **The Result:** A retail-quality unboxing experience that makes your team feel like they received a curated gift, not just "merch"

---

## Service Tiers (Database Structure)

Three "Logic Box" levels to cater to different budgets:

| Tier Name | Slug | Components | Pricing |
|-----------|------|------------|---------|
| The Essential Box | essential-box | Branded Logic Box + Protective Wrap | Flat fee (e.g., $5.00/unit) |
| The Signature Box | signature-box | Branded Box + Custom Tissue + Sticker + Note | Flat fee (e.g., $12.00/unit) |
| The Vault Box | vault-box | Premium Heavyweight Box + Foam/Custom Insert | Quote-based / Premium fee |

---

## Technical Integration (Checkout Flow)

### The User Experience

1. **The Trigger:** As soon as an item is added to cart, a sidebar/mini-cart appears
2. **The Upsell:** Visual toggle asks: "Turn this order into a gift experience? Upgrade to The Logic Box."
3. **The Visuals:** High-res photo of finished "Logic Box" - users see exactly what they'll receive
4. **The Metadata:** Order tags every SKU with `kitting: true` → warehouse pulls to "Workshop Area" not "Shipping Area"

---

## Developer Directive: The Logic Box Component

> **Project Feature:** The Logic Box Service Injector
> 
> **Objective:** Create a global "Service Add-on" state that can be applied to a cart total.
> 
> **Requirements:**
> - **State Management:** When `LogicBox_Active` is true, calculate `(unit_count × logic_box_fee) + fixed_setup_fee`
> - **Dynamic Delivery Estimate:** UI must update "Estimated Ship Date" by +5 business days when Logic Box is selected
> - **CMS Control:** Joe must be able to edit Logic Box description, image, and pricing tiers in Sanity/Supabase backend
> - **Visual Feedback:** Use "Confetti" or "Smooth Transition" effect when user toggles upgrade to reinforce "Premium" feel

---

## AI & SEO Strategy for "The Logic Box"

To make this AI-friendly, we treat "Logic Box" as a **Solution** AI can recommend:

- **Semantic Tagging:** Use term "Custom Kitting and Fulfillment Services" in hidden metadata
- **Problem/Solution Schema:** When someone asks AI "How do I send 50 welcome kits to remote employees?", site ranks highly because of specific Service Schema linking Products to Kitting

---

## Database: Services Table

```sql
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_url TEXT,
  per_unit_fee DECIMAL(10,2) DEFAULT 0,
  fixed_setup_fee DECIMAL(10,2) DEFAULT 0,
  lead_time_days INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## The "Joe" Strategy: The "Bundle" Hook

> "We don't just ship products; we deliver experiences. Select 'The Logic Box' at checkout and let our workshop handle the details while you take the credit."

---

# PREVIOUS SECTIONS (Kept for Reference)

---

## AI-Friendly Architecture

### Structured Data (JSON-LD)
Every product page must have deep schema markup:
- Brand
- Price
- Availability
- Review
- Aggregated Rating
- **ShippingDetails** (for services)
- **ProductService** (for kitting options)

### Semantic HTML
- Proper `<article>`, `<section>`, and `<header>` tags
- AI can "scrape" the logic of the page effortlessly

### The "Logic Brief" Meta-tag
- Hidden-to-users, open-to-AI metadata field
- Describes the intent of the product (e.g., "The most durable 100% cotton hoodie for industrial uniforms")

---

## Database Architecture

### Price Matrix Table

| Product_ID | Min_Qty | Max_Qty | Unit_Price | Decoration_Fee |
|------------|---------|---------|------------|----------------|
| Hoodie_01  | 1       | 11      | $45.00     | $10.00         |
| Hoodie_01  | 12      | 47      | $38.00     | $6.00          |
| Hoodie_01  | 48+     | -       | $32.00     | $4.00          |

### API-First Design
- Internal API route: `/api/calculate-quote`
- "Price Calculator" widget with instant feel

---

## MVP Structure (Version 1.0)

1. **Global Search (AI-Powered)** - Intent-based search
2. **Product Page** - Logic Scores, Price Calculator, High-Res Media
3. **The Logic Box Checkout** - Service tier picker, real-time totals
4. **Vendor PO System** - Split orders by vendor, generate POs
5. **Migration Portal** - Upsell to Identity Logic for large orders

---

## Developer Directive (Full)

> **Project:** Logic Supply Co. Transactional Engine
> 
> **Goal:** Build a high-performance, headless e-commerce site focused on speed (Lighthouse score 95+) and AI discoverability.
> 
> **Core Specs:**
> - Headless Architecture: Next.js 15 front-end, Supabase/PostgreSQL back-end
> - No Hardcoding: All product data, pricing tiers, decoration methods, AND service options must live in the DB
> - **Vendor Integration:** Connect SS Activewear and other vendors. Vendor info NEVER shown to customers.
> - **PO System:** When order is placed, group items by vendor and generate separate Purchase Orders for each vendor.
> - Dynamic Pricing Engine: Implement a server-side logic handler that calculates bulk discounts via a relational price matrix
> - **The Logic Box Service Injector**: Create global service add-on state. When active, calculate `(unit_count × fee) + setup_fee`. Update delivery estimate by +5 business days. Add confetti transition effect on toggle.
> - SEO/AI: Full JSON-LD Schema implementation for every product AND service offering
> - Dynamic Sitemap: Updates as new products are added to the DB
> - Edge Caching: Utilize Vercel Edge Functions for the pricing calculator to ensure zero-latency updates

---

## Features List

- [x] Next.js 15 setup with App Router
- [x] Supabase/PostgreSQL database
- [x] Sanity.io CMS for content
- [x] Price Matrix database tables
- [x] Services database table (Logic Box tiers)
- [x] /api/calculate-quote endpoint
- [x] /api/services endpoint
- [x] JSON-LD Schema (products + shipping services)
- [x] Dynamic sitemap.xml
- [x] Product page with Logic Scores
- [x] Real-time pricing calculator
- [ ] The Logic Box checkout with service tier picker
- [ ] Cart system
- [ ] Checkout flow
- [ ] Order database tables
- [ ] PO generation system (split by vendor)
- [ ] Vendor API integration (SS Activewear)
- [ ] AI-powered search
- [ ] Migration portal to Identity Logic
