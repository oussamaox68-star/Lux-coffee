'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Package, CheckCircle, Trash2, Search, Phone, Mail, MapPin, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/use-toast'
import { getOrders, updateOrderStatus, deleteOrder, type OrderItem } from '@/app/actions/orders'

interface Order {
  id: string
  customer_name: string
  customer_email: string
  customer_address: string
  customer_phone: string
  items: OrderItem[]
  total: number
  status: string
  payment_method: string
  created_at: string
}

export default function AdminOrdersPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isAuthenticated, setIsAuthenticated] = React.useState(false)
  const [orders, setOrders] = React.useState<Order[]>([])
  const [loading, setLoading] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [filterStatus, setFilterStatus] = React.useState('')

  React.useEffect(() => {
    const checkAuth = () => {
      const authCookie = document.cookie.includes('admin_auth=true')
      setIsAuthenticated(authCookie)
      if (!authCookie) {
        router.push('/admin/login')
        return
      }
    }
    checkAuth()
  }, [router])

  const handleLogout = () => {
    document.cookie = 'admin_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    router.push('/admin/login')
  }

  React.useEffect(() => {
    if (!isAuthenticated) return

    const fetchOrders = async () => {
      setLoading(true)
      const data = await getOrders()
      setOrders(data)
      setLoading(false)
    }

    fetchOrders()
  }, [isAuthenticated])

  const handleStatusChange = async (id: string, newStatus: string) => {
    const result = await updateOrderStatus(id, newStatus)
    if (result.success) {
      setOrders(orders.map(order => 
        order.id === id ? { ...order, status: newStatus } : order
      ))
      toast({
        title: 'Status Updated',
        description: `Order status changed to ${newStatus}`,
      })
    } else {
      toast({
        title: 'Error',
        description: 'Failed to update order status',
        variant: 'destructive',
      })
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this order?')) return

    const result = await deleteOrder(id)
    if (result.success) {
      setOrders(orders.filter(order => order.id !== id))
      toast({
        title: 'Deleted',
        description: 'Order deleted successfully',
      })
    } else {
      toast({
        title: 'Error',
        description: 'Failed to delete order',
        variant: 'destructive',
      })
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_phone.includes(searchQuery)
    
    const matchesStatus = !filterStatus || order.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-400'
      case 'completed':
        return 'bg-blue-500/20 text-blue-400'
      case 'cancelled':
        return 'bg-red-500/20 text-red-400'
      default:
        return 'bg-yellow-500/20 text-yellow-400'
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-luxury-black">
      {/* Header */}
      <header className="border-b border-gold-500/20 bg-luxury-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={() => router.push('/admin/dashboard')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-2xl font-bold text-gradient">Orders Management</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-6 flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <Input
              type="text"
              placeholder="Search by name, email, or phone..."
              className="pl-10 bg-luxury-charcoal border-gold-500/30 text-gold-100 placeholder:text-gray-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex-1 max-w-xs">
            <select
              className="w-full bg-luxury-charcoal border border-gold-500/30 text-gold-100 rounded-md px-3 py-2"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-pulse">Loading orders...</div>
          </div>
        ) : (
          <div className="bg-luxury-charcoal border border-gold-500/20 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-luxury-dark">
                  <tr>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Order ID</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Customer</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Contact</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Items</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Total</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Payment</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Date</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="text-center py-12 text-gray-400">
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="border-t border-gold-500/10 hover:bg-gold-500/5">
                        <td className="py-3 px-4 text-gray-400 text-sm">
                          {order.id.slice(0, 8)}...
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <div className="text-gold-400 font-medium">{order.customer_name}</div>
                            <div className="text-xs text-gray-500">{order.customer_email}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2 text-gray-400 text-sm">
                              <Phone className="h-3 w-3" />
                              <span>{order.customer_phone}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-400 text-sm">
                              <MapPin className="h-3 w-3" />
                              <span className="truncate max-w-[150px]">{order.customer_address}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-gray-300">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="text-xs">
                                {item.name} x{item.quantity}
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gold-400 font-medium">
                          ${order.total.toFixed(2)}
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-xs capitalize text-gray-400">
                            {order.payment_method}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs capitalize ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2 text-gray-400 text-sm">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(order.created_at).toLocaleDateString()}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            {order.status === 'pending' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusChange(order.id, 'confirmed')}
                                className="text-green-400 hover:text-green-300"
                              >
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                            )}
                            {order.status === 'confirmed' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusChange(order.id, 'completed')}
                                className="text-blue-400 hover:text-blue-300"
                              >
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(order.id)}
                              className="text-red-400 hover:text-red-300 hover:border-red-500/50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
