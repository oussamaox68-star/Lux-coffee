'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export interface OrderItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  slug: string
}

export interface CreateOrderData {
  customer_name: string
  customer_email: string
  customer_address: string
  customer_phone: string
  items: OrderItem[]
  total: number
  payment_method: string
  payment_id?: string
}

export async function createOrder(data: CreateOrderData) {
  const supabase = await createClient()
  
  console.log('Creating order with data:', data)
  
  const { error } = await supabase
    .from('orders')
    .insert({
      customer_name: data.customer_name,
      customer_email: data.customer_email,
      customer_address: data.customer_address,
      customer_phone: data.customer_phone,
      items: data.items,
      total: data.total,
      payment_method: data.payment_method,
      payment_id: data.payment_id || null,
      status: 'pending',
    })
  
  if (error) {
    console.error('Error creating order:', error)
    return { success: false, error: error.message }
  }
  
  console.log('Order created successfully')
  
  revalidatePath('/admin/orders')
  revalidatePath('/orders')
  
  return { success: true }
}

export async function getOrders() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching orders:', error)
    return []
  }
  
  return data
}

export async function getOrderById(id: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) {
    console.error('Error fetching order:', error)
    return null
  }
  
  return data
}

export async function updateOrderStatus(id: string, status: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('orders')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)
  
  if (error) {
    console.error('Error updating order status:', error)
    return { success: false, error: error.message }
  }
  
  revalidatePath('/admin/orders')
  revalidatePath('/orders')
  
  return { success: true }
}

export async function deleteOrder(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('orders')
    .delete()
    .eq('id', id)
  
  if (error) {
    console.error('Error deleting order:', error)
    return { success: false, error: error.message }
  }
  
  revalidatePath('/admin/orders')
  revalidatePath('/orders')
  
  return { success: true }
}
