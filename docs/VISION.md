# Logic Supply Co. - Comprehensive Vision

## The Goal
**"The easiest experience they've ever had"** - A comprehensive platform where customers can manage everything in one place.

---

## 🔐 1. Authentication & Profile Logic

### Supabase Auth
- Email/password signup and login
- OAuth (Google, etc.)
- Password reset

### Brand Preferences (Per User)
- Primary brand colors
- Preferred fit styles (Slim vs. Boxy)
- Saved for faster reordering

### "Whale" Feature: Company Accounts
- Multiple team members under one company
- Shared order history
- Shared logo library
- Role-based access (Admin, Member, Viewer)

---

## 🏢 2. Persistent Logo Library

### Storage
- Use Supabase Storage or AWS S3
- Folder structure: `/{company_id}/logos/`

### Supported Formats
- Vector: .AI, .EPS, .SVG
- High-res raster: .PNG, .JPG

### Metadata (Per Logo)
- Color_Count (number)
- Primary_Colors (hex codes)
- Original_Filename (string)
- Uploaded_At (timestamp)
- Logo_ID (UUID)

### UI/UX
- Gallery view of all uploaded logos
- "Use for Current Order" button
- Delete/replace functionality

---

## 📦 3. Order History & One-Click Reorder

### Order History
- View all past orders
- Order status (pending, processing, shipped, delivered)
- Tracking numbers
- Download invoices

### Smart Reorder
- One-click reorder button
- Automatically adds exact SKUs from previous order
- Includes the Logo_ID used in original order
- Presists quantity and customization

---

## 💬 4. Communication Portal (MVP)

### Comment Threads
- Tied to specific Order_ID
- Thread-based conversation
- Timestamps on all messages

### Notifications
- Email alert to Joe when client leaves comment
- SMS option for urgent items
- In-app notification badge
- Client notified when Joe responds

### Phase 1 (MVP)
- Simple comment thread per order
- No full chat system yet

---

## 🔍 5. Intent-Based Search (AI Discovery Engine)

### The Front-End
- Natural language search interface
- Chat-like or Guided Prompt UI
- Examples: "I need warm jackets for outdoor workers under $60"

### The LLM Layer
- API: OpenAI or Google Gemini
- RAG (Retrieval-Augmented Generation)
- Context: Your catalog + brand philosophy

### The Log Logic
```sql
CREATE TABLE search_intent_logs (
  id UUID PRIMARY KEY,
  query_text TEXT,
  intent_found BOOLEAN,
  category VARCHAR,
  quantity VARCHAR,
  use_case VARCHAR,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE market_gaps (
  id UUID PRIMARY KEY,
  unmatched_query TEXT,
  suggested_category VARCHAR,
  frequency INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Output Format
The AI returns:
- **3 Internal Recommendations** (products you sell)
- **1 External Expert Advice** (things you don't sell, but can recommend)

### Business Intelligence
- Log all unmatched queries to Market_Gap table
- Review quarterly to find product gaps
- Inform purchasing decisions

---

## Technical Requirements

### Database Tables Needed

```sql
-- Users & Profiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT,
  company_name TEXT,
  phone TEXT,
  is_company_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE company_members (
  id UUID PRIMARY KEY,
  company_id UUID REFERENCES profiles,
  user_id UUID REFERENCES auth.users,
  role TEXT DEFAULT 'member'
);

-- Brand Preferences
CREATE TABLE brand_preferences (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES profiles,
  primary_colors TEXT[],
  fit_preference TEXT,
  updated_at TIMESTAMPTZ
);

-- Logos
CREATE TABLE logos (
  id UUID PRIMARY KEY,
  company_id UUID REFERENCES profiles,
  name TEXT,
  storage_url TEXT,
  color_count INTEGER,
  primary_colors TEXT[],
  original_filename TEXT,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders (Extended)
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES profiles,
  status TEXT DEFAULT 'pending',
  subtotal DECIMAL(10,2),
  service_fee DECIMAL(10,2),
  total DECIMAL(10,2),
  shipping_address JSONB,
  logo_id UUID REFERENCES logos,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Messages
CREATE TABLE messages (
  id UUID PRIMARY KEY,
  order_id UUID REFERENCES orders,
  user_id UUID REFERENCES profiles,
  from_admin BOOLEAN DEFAULT false,
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Search Logs
CREATE TABLE search_intent_logs (
  id UUID PRIMARY KEY,
  query_text TEXT,
  intent_found BOOLEAN,
  category VARCHAR,
  quantity VARCHAR,
  use_case VARCHAR,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE market_gaps (
  id UUID PRIMARY KEY,
  unmatched_query TEXT,
  suggested_category VARCHAR,
  frequency INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Phased Approach

### Phase 1: MVP (Now)
- [x] Products catalog
- [x] Cart & Checkout
- [x] Stripe payment
- [ ] Products listing page

### Phase 2: User Accounts
- [ ] User signup/login
- [ ] Company accounts
- [ ] Order history
- [ ] Brand preferences
- [ ] Logo library

### Phase 3: Communication
- [ ] Comment threads per order
- [ ] Email/SMS notifications

### Phase 4: Intelligence
- [ ] Intent-based search
- [ ] AI recommendations
- [ ] Market gap tracking

### Phase 5: Advanced
- [ ] Virtual proofs
- [ ] Bulk CSV import
- [ ] AI product recommendations
