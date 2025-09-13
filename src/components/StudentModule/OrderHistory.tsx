import React, { useState } from 'react';
import { ArrowLeft, Calendar, Search, Download, Eye } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface OrderHistoryProps {
  onBack: () => void;
}

export default function OrderHistory({ onBack }: OrderHistoryProps) {
  const { state } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  const userOrders = state.orders.filter(order => order.user_id === state.user?.id);
  const filteredOrders = userOrders.filter(order =>
    order.queue_number.toString().includes(searchTerm) ||
    order.items.some(item => item.menu_item?.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'ready': return 'bg-orange-100 text-orange-800';
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'placed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (userOrders.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="h-6 w-6 text-gray-600" />
              </button>
              <h1 className="text-xl font-bold text-gray-800">Order History</h1>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto text-center">
            <div className="text-gray-400 mb-4">
              <Calendar className="h-24 w-24 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Order History</h3>
            <p className="text-gray-500 mb-6">You haven't placed any orders yet</p>
            <button
              onClick={onBack}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start Ordering
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="h-6 w-6 text-gray-600" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Order History</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Search and Stats */}
          <div className="mb-6 grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by order number or item..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-md text-center">
              <p className="text-2xl font-bold text-blue-600">{userOrders.length}</p>
              <p className="text-sm text-gray-600">Total Orders</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-md text-center">
              <p className="text-2xl font-bold text-green-600">
                ₹{userOrders.reduce((sum, order) => sum + order.total_amount, 0)}
              </p>
              <p className="text-sm text-gray-600">Total Spent</p>
            </div>
          </div>

          {/* Orders Grid */}
          {selectedOrder ? (
            /* Order Details View */
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-blue-600 hover:text-blue-700 mb-2"
                  >
                    ← Back to orders
                  </button>
                  <h2 className="text-xl font-bold text-gray-800">Order #{selectedOrder.queue_number}</h2>
                  <p className="text-gray-600">Placed on {new Date(selectedOrder.created_at).toLocaleString()}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.order_status)}`}>
                    {selectedOrder.order_status.charAt(0).toUpperCase() + selectedOrder.order_status.slice(1)}
                  </span>
                  <button className="bg-gray-100 text-gray-600 p-2 rounded-lg hover:bg-gray-200">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Items Ordered</h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.menu_item?.image_url}
                          alt={item.menu_item?.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-medium text-gray-800">{item.menu_item?.name}</p>
                          <p className="text-sm text-gray-600">{item.menu_item?.description}</p>
                          <p className="text-sm text-blue-600">₹{item.price} × {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-gray-800">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Details */}
              <div className="border-t pt-6">
                <h3 className="font-semibold text-gray-800 mb-4">Payment Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-800">₹{selectedOrder.total_amount - selectedOrder.delivery_charges}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery Charges</span>
                      <span className="text-gray-800">₹{selectedOrder.delivery_charges}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold">
                      <span className="text-gray-800">Total Paid</span>
                      <span className="text-gray-800">₹{selectedOrder.total_amount}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method</span>
                      <span className="text-gray-800 capitalize">{selectedOrder.payment_method}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status</span>
                      <span className={`font-medium ${
                        selectedOrder.payment_status === 'completed' ? 'text-green-600' : 'text-orange-600'
                      }`}>
                        {selectedOrder.payment_status.charAt(0).toUpperCase() + selectedOrder.payment_status.slice(1)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Transaction ID</span>
                      <span className="text-gray-800 font-mono text-sm">TXN{selectedOrder.id}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Orders List View */
            <div className="grid gap-4">
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Order #{order.queue_number}</h3>
                      <p className="text-gray-600 text-sm">
                        {new Date(order.created_at).toLocaleDateString()} • {new Date(order.created_at).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.order_status)}`}>
                        {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
                      </span>
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-200"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Items</p>
                      <p className="font-semibold text-gray-800">{order.items.length} items</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="font-semibold text-gray-800">₹{order.total_amount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Payment</p>
                      <p className="font-semibold text-gray-800 capitalize">{order.payment_method}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {order.items.slice(0, 3).map((item: any) => (
                      <span key={item.id} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                        {item.quantity}× {item.menu_item?.name}
                      </span>
                    ))}
                    {order.items.length > 3 && (
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                        +{order.items.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredOrders.length === 0 && searchTerm && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No orders found</h3>
              <p className="text-gray-500">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}