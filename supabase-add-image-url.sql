-- Add image_url column to products table
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Update existing products to have a default image URL if needed
-- UPDATE products SET image_url = 'https://via.placeholder.com/400' WHERE image_url IS NULL;
