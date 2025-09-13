import React, { useState } from 'react';
import { ShoppingBag, Menu, Clock, History, User, LogOut, Bell } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import ViewMenu from './ViewMenu';
import PlaceOrder from './PlaceOrder';
import Payment from './Payment';
import QueueToken from './QueueToken';
import TrackOrder from './TrackOrder';
import OrderHistory from './OrderHistory';

interface StudentDashboardProps {
  onLogout: () => void;
}

export default function StudentDashboard({ onLogout }: StudentDashboardProps) {
  const { state } = useApp();
  const [currentView, setCurrentView] = useState<'dashboard' | 'menu' | 'cart' | 'payment' | 'queue' | 'track' | 'history'>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const userOrders = state.orders.filter(order => order.user_id === state.user?.id);
  const pendingOrders = userOrders.filter(order => !['completed', 'cancelled'].includes(order.order_status));
  
  const menuItems = [
    {
      id: 'menu',
      title: 'View Menu',
      description: 'Browse available items and add to cart',
      icon: Menu,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    {
      id: 'queue',
      title: 'Queue Token',
      description: 'Get your virtual queue number',
      icon: Clock,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100'
    },
    {
      id: 'track',
      title: 'Track Order',
      description: 'Monitor your order status in real-time',
      icon: Bell,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100'
    },
    {
      id: 'history',
      title: 'Order History',
      description: 'View previous orders and receipts',
      icon: History,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100'
    }
  ];

  if (currentView === 'menu') {
    return <ViewMenu onBack={() => setCurrentView('dashboard')} onViewCart={() => setCurrentView('cart')} />;
  }

  if (currentView === 'cart') {
    return <PlaceOrder onBack={() => setCurrentView('menu')} onProceedToPayment={() => setCurrentView('payment')} />;
  }

  if (currentView === 'payment') {
    return <Payment onBack={() => setCurrentView('cart')} onPaymentComplete={() => setCurrentView('queue')} />;
  }

  if (currentView === 'queue') {
    return <QueueToken onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'track') {
    return <TrackOrder onBack={() => setCurrentView('dashboard')} onSelectOrder={setSelectedOrder} selectedOrder={selectedOrder} />;
  }

  if (currentView === 'history') {
    return <OrderHistory onBack={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-full">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Welcome, {state.user?.name}</h1>
                <p className="text-gray-600 text-sm">College ID: {state.user?.college_id}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {state.cart.length > 0 && (
                <button
                  onClick={() => setCurrentView('cart')}
                  className="relative bg-blue-100 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                    {state.cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </button>
              )}
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Orders</p>
                <p className="text-2xl font-bold text-blue-600">{pendingOrders.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Cart Items</p>
                <p className="text-2xl font-bold text-green-600">{state.cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <ShoppingBag className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Orders</p>
                <p className="text-2xl font-bold text-purple-600">{userOrders.length}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <History className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setCurrentView(item.id as any)}
              className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
            >
              <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-6 border border-gray-100 h-full">
                <div className={`bg-gradient-to-r ${item.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`h-8 w-8 text-transparent bg-gradient-to-r ${item.color} bg-clip-text`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm text-center">
                  {item.description}
                </p>
                <button className={`mt-4 w-full bg-gradient-to-r ${item.color} text-white py-2 px-4 rounded-lg font-medium hover:shadow-md transition-all duration-300`}>
                  Access
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        {pendingOrders.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Active Orders</h2>
            <div className="grid gap-4">
              {pendingOrders.slice(0, 3).map((order) => (
                <div key={order.id} className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-800">Order #{order.queue_number}</h3>
                      <p className="text-sm text-gray-600">₹{order.total_amount} • {order.items.length} items</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.order_status === 'placed' ? 'bg-blue-100 text-blue-800' :
                        order.order_status === 'preparing' ? 'bg-yellow-100 text-yellow-800' :
                        order.order_status === 'ready' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}