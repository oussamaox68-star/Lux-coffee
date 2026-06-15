'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getProducts() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw new Error(error.message)
  return data
}

export async function createProduct(data: {
  name: string
  price: number
  description: string
  category: string
  image_url: string
}) {
  console.log("Received data in createProduct:", data);
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('products')
    .insert({
      name: data.name,
      price: data.price,
      description: data.description,
      category: data.category,
      image_url: data.image_url
    })
  
  if (error) return { error: error.message }
  
  revalidatePath('/admin/products')
  revalidatePath('/products')
  return { success: true }
}

export async function updateProduct(id: number, data: {
  name: string
  price: number
  description: string
  category: string
  image_url: string
}) {
  console.log('Updating product ID:', id, 'with data:', data)
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('products')
    .update({
      name: data.name,
      price: data.price,
      description: data.description,
      category: data.category,
      image_url: data.image_url
    })
    .eq('id', id)
  
  if (error) return { error: error.message }
  
  revalidatePath('/admin/products')
  revalidatePath('/products')
  return { success: true }
}

export async function deleteProduct(id: number) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
  
  if (error) return { error: error.message }
  
  revalidatePath('/admin/products')
  revalidatePath('/products')
  return { success: true }
}
