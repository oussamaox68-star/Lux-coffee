'use server'
import { createClient } from '@/lib/supabase/server'

export async function setupOrdersTable() {
  const supabase = await createClient()
  
  // Create orders table using raw SQL
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS orders (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_address TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      items JSONB NOT NULL,
      total DECIMAL(10, 2) NOT NULL,
      status TEXT DEFAULT 'pending',
      payment_method TEXT DEFAULT 'paypal',
      payment_id TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
  `
  
  const { error: tableError } = await supabase.rpc('exec_sql', { sql: createTableSQL })
  
  if (tableError) {
    console.error('Error creating orders table:', tableError)
    return { success: false, error: tableError.message }
  }
  
  // Enable RLS
  const enableRLSSQL = `ALTER TABLE orders ENABLE ROW LEVEL SECURITY;`
  const { error: rlError } = await supabase.rpc('exec_sql', { sql: enableRLSSQL })
  
  if (rlError) {
    console.error('Error enabling RLS:', rlError)
    return { success: false, error: rlError.message }
  }
  
  // Create policies
  const insertPolicySQL = `
    CREATE POLICY IF NOT EXISTS "Anyone can insert orders" ON orders
    FOR INSERT
    WITH CHECK (true);
  `
  const { error: insertPolicyError } = await supabase.rpc('exec_sql', { sql: insertPolicySQL })
  
  if (insertPolicyError) {
    console.error('Error creating insert policy:', insertPolicyError)
    return { success: false, error: insertPolicyError.message }
  }
  
  const selectPolicySQL = `
    CREATE POLICY IF NOT EXISTS "Anyone can view orders" ON orders
    FOR SELECT
    USING (true);
  `
  const { error: selectPolicyError } = await supabase.rpc('exec_sql', { sql: selectPolicySQL })
  
  if (selectPolicyError) {
    console.error('Error creating select policy:', selectPolicyError)
    return { success: false, error: selectPolicyError.message }
  }
  
  return { success: true, message: 'Orders table created successfully' }
}
