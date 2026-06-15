import { getProductById } from '@/app/actions/products'
import AddToCartButton from '@/components/AddToCartButton'
import Image from 'next/image'

interface Props {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    return <div className="p-8 text-center">Product not found</div>
  }

  return (
    <div className="container mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        <Image 
          src={product.image_url || ''} 
          alt={product.name} 
          width={500} 
          height={500}
          className="w-full rounded-lg" 
        />
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl text-gold-600 mb-4">${product.price}</p>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-sm text-gray-500 mb-4">Category: {product.category}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  )
}
