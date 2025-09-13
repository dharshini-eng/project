import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Clock, ChefHat, CheckCircle, Bell } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface ViewOrdersProps {
  onBack: () => void;
}

export default function ViewOrders({ onBack }: ViewOrdersProps) {
  const { state, dispatch } = useApp();
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const statusOptions = [
    { value: 'all', label: 'All Orders', color: 'bg-gray-100 text-gray-800' },
    { value: 'placed', label: 'New Orders', color: 'bg-blue-100 text-blue-800' },
    { value: 'preparing', label: 'Preparing', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'ready', label: 'Ready', color: 'bg-green-100 text-green-800' },
    { value: 'completed', label: 'Completed', color: 'bg-gray-100 text-gray-600' }
  ];

  const filteredOrders = state.orders.filter(order => {
    const matchesStatus = selectedStatus === 'all' || order.order_status === selectedStatus;
    const matchesSearch = order.queue_number.toString().includes(searchTerm) ||
                         order.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.some(item => item.menu_item?.name.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { id: orderId, status: newStatus as any } });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'placed': return Clock;
      case 'preparing': return ChefHat;
      case 'ready': return Bell;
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

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'placed': return 'preparing';
      case 'preparing': return 'ready';
      case 'ready': return 'completed';
      default: return currentStatus;
    }
  };

  const getNextStatusLabel = (currentStatus: string) => {
    switch (currentStatus) {
      case 'placed': return 'Start Preparing';
      case 'preparing': return 'Mark Ready';
      case 'ready': return 'Complete Order';
      default: return 'Completed';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="h-6 w-6 text-gray-600" />
              </button>
              <h1 className="text-xl font-bold text-gray-800">View Orders</h1>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                {filteredOrders.length} orders
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by order number, customer name, or item..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedStatus(option.value)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedStatus === option.value
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No orders found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredOrders.map((order) => {
              const StatusIcon = getStatusIcon(order.order_status);
              const nextStatus = getNextStatus(order.order_status);
              const nextStatusLabel = getNextStatusLabel(order.order_status);
              
              return (
                <div key={order.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                  <div className="p-6">
                    {/* Order Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-full ${getStatusColor(order.order_status)}`}>
                          <StatusIcon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">Order #{order.queue_number}</h3>
                          <p className="text-gray-600">
                            {order.user?.name} • {order.user?.college_id} • {order.user?.mobile}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(order.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.order_status)} mb-2`}>
                          {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
                        </div>
                        <p className="text-lg font-bold text-gray-800">₹{order.total_amount}</p>
                        <p className={`text-sm font-medium ${
                          order.payment_status === 'completed' ? 'text-green-600' : 'text-orange-600'
                        }`}>
                          {order.payment_status === 'completed' ? 'Paid' : 'Payment Pending'}
                        </p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Items:</h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {order.items.map((item: any) => (
                          <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <img
                                src={item.menu_item?.image_url}
                                alt={item.menu_item?.name}
                                className="w-12 h-12 object-cover rounded-lg"
                              />
                              <div>
                                <p className="font-medium text-gray-800">{item.menu_item?.name}</p>
                                <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                              </div>
                            </div>
                            <p className="font-semibold text-gray-800">₹{item.price * item.quantity}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Payment Method:</span> {order.payment_method.toUpperCase()}
                      </div>
                      
                      {order.order_status !== 'completed' && order.order_status !== 'cancelled' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, nextStatus)}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            order.order_status === 'placed' ? 'bg-blue-600 text-white hover:bg-blue-700' :
                            order.order_status === 'preparing' ? 'bg-green-600 text-white hover:bg-green-700' :
                            'bg-gray-600 text-white hover:bg-gray-700'
                          }`}
                        >
                          {nextStatusLabel}
                        </button>
                      )}
                    </div>

                    {/* Time Stamps */}
                    <div className="mt-4 pt-4 border-t text-xs text-gray-500 grid grid-cols-2 gap-4">
                      <div>
                        <span className="font-medium">Created:</span> {new Date(order.created_at).toLocaleString()}
                      </div>
                      <div>
                        <span className="font-medium">Updated:</span> {new Date(order.updated_at).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}