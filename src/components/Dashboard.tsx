import React from 'react';
import { Users, UserCog, ShoppingBag, ChefHat } from 'lucide-react';

interface DashboardProps {
  onSelectModule: (module: 'student' | 'staff') => void;
}

export default function Dashboard({ onSelectModule }: DashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-full">
              <ShoppingBag className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            KONGU CANTEEN
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Welcome to our digital food ordering system. Choose your access level to get started.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Student Module */}
            <div 
              onClick={() => onSelectModule('student')}
              className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 border border-gray-100 h-full">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-blue-100 to-blue-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-blue-500 group-hover:to-blue-600 transition-all duration-300">
                    <Users className="h-10 w-10 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Student Module</h3>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Browse menu & place orders</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Track order status & queue</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Multiple payment options</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">View order history</span>
                    </div>
                  </div>
                  <button className="mt-6 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg">
                    Access Student Portal
                  </button>
                </div>
              </div>
            </div>

            {/* Staff Module */}
            <div 
              onClick={() => onSelectModule('staff')}
              className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 border border-gray-100 h-full">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-purple-100 to-purple-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-purple-500 group-hover:to-purple-600 transition-all duration-300">
                    <ChefHat className="h-10 w-10 text-purple-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Admin Module</h3>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-600">Manage menu items & availability</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-600">Process orders & update status</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-600">Queue management system</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-600">Payment reports & analytics</span>
                    </div>
                  </div>
                  <button className="mt-6 w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg">
                    Access Admin Portal
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Choose Our System?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold text-xl">⚡</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Fast Ordering</h3>
                <p className="text-gray-600 text-sm">Quick and easy ordering process with real-time updates</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-yellow-600 font-bold text-xl">💳</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Multiple Payments</h3>
                <p className="text-gray-600 text-sm">UPI, Wallet, and Cash on Delivery options</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold text-xl">📱</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Real-time Updates</h3>
                <p className="text-gray-600 text-sm">Track your order status and queue position live</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}