-- SCHEMA FOR BIMBEL LUMA SAAS PLATFORM

-- 1. Tenants Table
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    logo_url TEXT,
    theme_primary TEXT DEFAULT '#0070f3',
    theme_secondary TEXT DEFAULT '#000000',
    theme_gradient TEXT DEFAULT 'linear-gradient(135deg, #0070f3 0%, #000000 100%)',
    whatsapp_number TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Profiles / Users Table (linked to Supabase Auth)
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES tenants(id) ON DELETE SET NULL,
    email TEXT NOT NULL,
    full_name TEXT,
    role TEXT CHECK (role IN ('super_admin', 'tenant_admin')) DEFAULT 'tenant_admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Subjects Table
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    category TEXT, -- e.g., 'Matematika', 'Fisika'
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    level TEXT, -- e.g., 'SD', 'SMP', 'SMA'
    is_popular BOOLEAN DEFAULT FALSE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Tutors Table
CREATE TABLE tutors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    specialty TEXT,
    experience_years INTEGER DEFAULT 0,
    rating DECIMAL(2, 1) DEFAULT 5.0,
    image_url TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Orders Table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    student_name TEXT NOT NULL,
    student_phone TEXT NOT NULL,
    items JSONB NOT NULL, -- Array of subjects/packages
    total_price DECIMAL(10, 2) NOT NULL,
    status TEXT CHECK (status IN ('pending', 'paid', 'failed', 'cancelled')) DEFAULT 'pending',
    payment_token TEXT, -- Midtrans Snap Token
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS (Row Level Security) - Basic Examples
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutors ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Tenants: Everyone can read active tenants by slug
CREATE POLICY "Public read tenants" ON tenants FOR SELECT USING (true);

-- Subjects: Public read per tenant
CREATE POLICY "Public read subjects" ON subjects FOR SELECT USING (true);

-- Tutors: Public read per tenant
CREATE POLICY "Public read tutors" ON tutors FOR SELECT USING (true);

-- Profiles: Users can read their own profile
CREATE POLICY "Users can read own profile" ON profiles FOR SELECT USING (auth.uid() = id);

-- Orders: Tenant admins can read orders for their tenant
CREATE POLICY "Tenant admins can read own tenant orders" ON orders FOR SELECT 
USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.tenant_id = orders.tenant_id));
