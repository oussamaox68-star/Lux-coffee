'use client'

import * as React from 'react'
import Link from 'next/link'
import { CheckCircle, ShoppingBag, ArrowRight, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-gradient-luxury border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="bg-green-500/20 rounded-full p-4">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Order Successful!</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Thank you for your purchase. Your order has been received and will be processed shortly.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-luxury-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-gold-500/20 bg-luxury-charcoal">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gold-500/20 rounded-full p-3 flex-shrink-0">
                      <ShoppingBag className="h-6 w-6 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gold-400 mb-2">Order Confirmation</h3>
                      <p className="text-gray-300">
                        You will receive an email confirmation with your order details and tracking information once your order is shipped.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-gold-500/20 rounded-full p-3 flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gold-400 mb-2">Payment Processed</h3>
                      <p className="text-gray-300">
                        Your payment has been successfully processed via PayPal. A receipt has been sent to your email.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-gold-500/20 rounded-full p-3 flex-shrink-0">
                      <Home className="h-6 w-6 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gold-400 mb-2">Delivery Information</h3>
                      <p className="text-gray-300">
                        Your order will be prepared and shipped to your provided address. Expected delivery time is 3-5 business days.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gold-500/20">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="luxury" size="lg" className="flex-1" asChild>
                      <Link href="/products">
                        Continue Shopping
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="flex-1" asChild>
                      <Link href="/">
                        <Home className="h-5 w-5 mr-2" />
                        Back to Home
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
