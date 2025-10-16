-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT,
  address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create icecreams table
CREATE TABLE public.icecreams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.icecreams ENABLE ROW LEVEL SECURITY;

-- Ice creams policies (public read access)
CREATE POLICY "Anyone can view ice creams"
  ON public.icecreams FOR SELECT
  USING (true);

-- Create orders table
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  items JSONB NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Orders policies
CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Anyone can create orders"
  ON public.orders FOR INSERT
  WITH CHECK (true);

-- Function to auto-create profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email)
  );
  RETURN NEW;
END;
$$;

-- Trigger for auto profile creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Enable realtime for icecreams table
ALTER TABLE public.icecreams REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.icecreams;

-- Insert sample ice cream data
INSERT INTO public.icecreams (name, description, price, stock, featured, image_url) VALUES
  ('Vanilla Dream', 'Classic Madagascar vanilla bean ice cream with a creamy, rich finish', 8.99, 50, true, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800'),
  ('Strawberry Bliss', 'Fresh strawberry ice cream made with real fruit', 9.99, 45, true, 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800'),
  ('Chocolate Indulgence', 'Rich dark chocolate ice cream with cocoa nibs', 10.99, 40, true, 'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=800'),
  ('Mint Chocolate Chip', 'Cool mint ice cream with premium chocolate chips', 9.99, 35, false, 'https://images.unsplash.com/photo-1594007653614-f6c992b0c551?w=800'),
  ('Salted Caramel', 'Sweet caramel with a hint of sea salt', 11.99, 30, true, 'https://images.unsplash.com/photo-1560800452-f2d475982b96?w=800'),
  ('Pistachio Paradise', 'Creamy pistachio ice cream with real nuts', 12.99, 25, false, 'https://images.unsplash.com/photo-1633933358116-a27b902fad35?w=800');