import React, { useState } from 'react';
import { ChefHat, Menu, ShoppingBag, Clock, TrendingUp, Users, LogOut, Bell } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import ManageMenu from './ManageMenu';
import ViewOrders from './ViewOrders';
import QueueManagement from './QueueManagement';
import PaymentReports from './PaymentReports';

interface StaffDashboardProps {
  onLogout: () => void;
}

export default function StaffDashboard({ onLogout }: StaffDashboardProps) {
  const { state } = useApp();
  const [currentView, setCurrentView] = useState<'dashboard' | 'menu' | 'orders' | 'queue' | 'reports'>('dashboard');

  const totalOrders = state.orders.length;
  const pendingOrders = state.orders.filter(order => !['completed', 'cancelled'].includes(order.order_status)).length;
  const todayRevenue = state.orders
    .filter(order => order.payment_status === 'completed')
    .reduce((sum, order) => sum + order.total_amount, 0);
  const availableItems = state.menuItems.filter(item => item.is_available).length;

  const menuItems = [
    {
      id: 'menu',
      title: 'Manage Menu',
      description: 'Add, edit, and manage menu items',
      icon: Menu,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      count: state.menuItems.length
    },
    {
      id: 'orders',
      title: 'View Orders',
      description: 'Monitor and process customer orders',
      icon: ShoppingBag,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      count: pendingOrders
    },
    {
      id: 'queue',
      title: 'Queue Management',
      description: 'Control order queue and timing',
      icon: Clock,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
      count: state.queueSettings.currentServing
    },
    {
      id: 'reports',
      title: 'Payment Reports',
      description: 'View sales analytics and reports',
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      count: `₹${todayRevenue}`
    }
  ];

  if (currentView === 'menu') {
    return <ManageMenu onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'orders') {
    return <ViewOrders onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'queue') {
    return <QueueManagement onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'reports') {
    return <PaymentReports onBack={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-3 rounded-full">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
                <p className="text-gray-600 text-sm">Welcome, {state.user?.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {pendingOrders > 0 && (
                <div className="relative">
                  <Bell className="h-6 w-6 text-gray-600" />
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {pendingOrders}
                  </span>
                </div>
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
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Orders</p>
                <p className="text-2xl font-bold text-blue-600">{totalOrders}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <ShoppingBag className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Orders</p>
                <p className="text-2xl font-bold text-orange-600">{pendingOrders}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-full">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Today's Revenue</p>
                <p className="text-2xl font-bold text-green-600">₹{todayRevenue}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Available Items</p>
                <p className="text-2xl font-bold text-purple-600">{availableItems}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Menu className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Management Options */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
                <p className="text-gray-600 text-sm text-center mb-3">
                  {item.description}
                </p>
                <div className="text-center">
                  <span className="text-lg font-bold text-gray-800">{item.count}</span>
                </div>
                <button className={`mt-4 w-full bg-gradient-to-r ${item.color} text-white py-2 px-4 rounded-lg font-medium hover:shadow-md transition-all duration-300`}>
                  Access
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <ShoppingBag className="h-5 w-5 mr-2 text-green-600" />
              Recent Orders
            </h2>
            <div className="space-y-4">
              {state.orders.slice(-5).reverse().map((order) => (
                <div key={order.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">Order #{order.queue_number}</h3>
                    <p className="text-sm text-gray-600">₹{order.total_amount} • {order.items.length} items</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.order_status === 'placed' ? 'bg-blue-100 text-blue-800' :
                    order.order_status === 'preparing' ? 'bg-yellow-100 text-yellow-800' :
                    order.order_status === 'ready' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Queue Status */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-orange-600" />
              Queue Status
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Currently Serving</span>
                <span className="font-bold text-orange-600">#{state.queueSettings.currentServing}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Queue Status</span>
                <span className={`font-bold ${state.queueSettings.isPaused ? 'text-red-600' : 'text-green-600'}`}>
                  {state.queueSettings.isPaused ? 'Paused' : 'Active'}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Average Wait Time</span>
                <span className="font-bold text-blue-600">{state.queueSettings.estimatedWaitTime} min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}