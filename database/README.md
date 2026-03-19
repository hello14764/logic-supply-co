# Database Setup

## How to Run the Migration

### Option 1: Supabase Dashboard (Recommended)

1. Go to: https://supabase.com/dashboard/project/aquupqiddzmdoaxmppzp
2. Click **SQL Editor** in the left sidebar
3. Click **New query**
4. Copy and paste the contents of `migration.sql`
5. Click **Run**

### Option 2: Command Line

```bash
# Install postgresql client
brew install postgresql

# Connect and run
PGPASSWORD='your-password' psql -h db.aquupqiddzmdoaxmppzp.supabase.co -U postgres -d postgres -f migration.sql
```

## Tables Created

| Table | Purpose |
|-------|---------|
| categories | Product categories |
| vendors | Vendor information |
| decoration_methods | Standardized decoration options |
| products | Extended with vendor_id, source_type |
| product_pricing | Tiered pricing |
| customers | B2C customers |
| orders | Customer orders |
| order_items | Order line items |
| purchase_orders | POs to vendors |
| purchase_order_items | PO line items |
| users | Admin users |

## What's Next After Running

1. Verify tables created in Supabase Dashboard → Table Editor
2. Products will need to be re-synced with new schema
3. Start building the B2C features
