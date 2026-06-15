export interface Product {
  id: number
  name: string
  price: number
  description: string | null
  category: string | null
  image_url: string | null
  created_at: string
  rating?: number
  reviews?: number
  featured?: boolean
  originalPrice?: number
}
