'use client'

import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/contexts/CartContext'
import { useToast } from '@/components/ui/use-toast'
import type { Product } from '@/app/actions/products'

interface Props {
  product: Product
}

export default function AddToCartButton({ product }: Props) {
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image_url || '',
      slug: product.id,
    })

    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart`,
    })
  }

  return (
    <Button
      size="lg"
      className="w-full bg-gold-600 hover:bg-gold-700 text-white font-semibold"
      onClick={handleAddToCart}
    >
      <ShoppingCart className="h-5 w-5 mr-2" />
      Add to Cart
    </Button>
  )
}
