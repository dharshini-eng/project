import React from 'react';
import { ArrowLeft, Clock, ChefHat, CheckCircle, Package } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface TrackOrderProps {
  onBack: () => void;
  onSelectOrder: (order: any) => void;
  selectedOrder: any;
}

export default function TrackOrder({ onBack, onSelectOrder, selectedOrder }: TrackOrderProps) {
  const { state } = useApp();
  
  const userOrders = state.orders.filter(order => order.user_id === state.user?.id);
  const activeOrders = userOrders.filter(order => !['completed', 'cancelled'].includes(order.order_status));

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'placed': return Clock;
      case 'preparing': return ChefHat;
      case 'ready': return Package;
      case 'completed': return CheckCircle;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'placed': return 'text-blue-600 bg-blue-100';
      case 'preparing': return 'text-yellow-600 bg-yellow-100';
      case 'ready': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getProgressWidth = (status: string) => {
    switch (status) {
      case 'placed': return '25%';
      case 'preparing': return '50%';
      case 'ready': return '75%';
      case 'completed': return '100%';
      default: return '0%';
    }
  };

  if (activeOrders.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="h-6 w-6 text-gray-600" />
              </button>
              <h1 className="text-xl font-bold text-gray-800">Track Orders</h1>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto text-center">
            <div className="text-gray-400 mb-4">
              <Package className="h-24 w-24 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Active Orders</h3>
            <p className="text-gray-500 mb-6">You don't have any orders to track right now</p>
            <button
              onClick={onBack}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Dashboard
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
            <h1 className="text-xl font-bold text-gray-800">Track Orders</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Active Orders List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Active Orders</h2>
                <div className="space-y-4">
                  {activeOrders.map((order) => {
                    const StatusIcon = getStatusIcon(order.order_status);
                    return (
                      <div
                        key={order.id}
                        onClick={() => onSelectOrder(order)}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedOrder?.id === order.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-800">Order #{order.queue_number}</h3>
                          <div className={`p-2 rounded-full ${getStatusColor(order.order_status)}`}>
                            <StatusIcon className="h-4 w-4" />
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">₹{order.total_amount} • {order.items.length} items</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(order.created_at).toLocaleString()}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="lg:col-span-2">
              {selectedOrder ? (
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">Order #{selectedOrder.queue_number}</h2>
                      <p className="text-gray-600">Placed on {new Date(selectedOrder.created_at).toLocaleString()}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.order_status)}`}>
                      {selectedOrder.order_status.charAt(0).toUpperCase() + selectedOrder.order_status.slice(1)}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Order Progress</span>
                      <span className="text-sm text-gray-500">
                        {selectedOrder.order_status === 'placed' && 'Order Received'}
                        {selectedOrder.order_status === 'preparing' && 'Being Prepared'}
                        {selectedOrder.order_status === 'ready' && 'Ready for Pickup'}
                        {selectedOrder.order_status === 'completed' && 'Completed'}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: getProgressWidth(selectedOrder.order_status) }}
                      ></div>
                    </div>
                  </div>

                  {/* Status Timeline */}
                  <div className="mb-8">
                    <h3 className="font-semibold text-gray-800 mb-4">Order Timeline</h3>
                    <div className="space-y-4">
                      <div className={`flex items-center space-x-3 ${
                        ['placed', 'preparing', 'ready', 'completed'].includes(selectedOrder.order_status) ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        <div className={`w-3 h-3 rounded-full ${
                          ['placed', 'preparing', 'ready', 'completed'].includes(selectedOrder.order_status) ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <span className="font-medium">Order Placed</span>
                        <span className="text-sm text-gray-500">
                          {new Date(selectedOrder.created_at).toLocaleTimeString()}
                        </span>
                      </div>

                      <div className={`flex items-center space-x-3 ${
                        ['preparing', 'ready', 'completed'].includes(selectedOrder.order_status) ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        <div className={`w-3 h-3 rounded-full ${
                          ['preparing', 'ready', 'completed'].includes(selectedOrder.order_status) ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <span className="font-medium">Preparing</span>
                        {['preparing', 'ready', 'completed'].includes(selectedOrder.order_status) && (
                          <span className="text-sm text-gray-500">In kitchen</span>
                        )}
                      </div>

                      <div className={`flex items-center space-x-3 ${
                        ['ready', 'completed'].includes(selectedOrder.order_status) ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        <div className={`w-3 h-3 rounded-full ${
                          ['ready', 'completed'].includes(selectedOrder.order_status) ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <span className="font-medium">Ready for Pickup</span>
                        {selectedOrder.order_status === 'ready' && (
                          <span className="text-sm text-green-600 font-medium">Please collect your order</span>
                        )}
                      </div>

                      <div className={`flex items-center space-x-3 ${
                        selectedOrder.order_status === 'completed' ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        <div className={`w-3 h-3 rounded-full ${
                          selectedOrder.order_status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <span className="font-medium">Completed</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-4">Order Items</h3>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item: any) => (
                        <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <img
                              src={item.menu_item?.image_url}
                              alt={item.menu_item?.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div>
                              <p className="font-medium text-gray-800">{item.menu_item?.name}</p>
                              <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                            </div>
                          </div>
                          <p className="font-semibold text-gray-800">₹{item.price * item.quantity}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="mt-6 pt-6 border-t">
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>₹{selectedOrder.total_amount - selectedOrder.delivery_charges}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Delivery Charges</span>
                        <span>₹{selectedOrder.delivery_charges}</span>
                      </div>
                      <div className="flex justify-between text-lg font-semibold text-gray-800">
                        <span>Total</span>
                        <span>₹{selectedOrder.total_amount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-md p-6 text-center">
                  <div className="text-gray-400 mb-4">
                    <Package className="h-16 w-16 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Select an Order</h3>
                  <p className="text-gray-500">Choose an order from the list to view its details and tracking information</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}