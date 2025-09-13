import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, DollarSign, CreditCard, Calendar, Download } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface PaymentReportsProps {
  onBack: () => void;
}

export default function PaymentReports({ onBack }: PaymentReportsProps) {
  const { state } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const paidOrders = state.orders.filter(order => order.payment_status === 'completed');
  const totalRevenue = paidOrders.reduce((sum, order) => sum + order.total_amount, 0);
  const avgOrderValue = paidOrders.length > 0 ? Math.round(totalRevenue / paidOrders.length) : 0;

  const paymentMethods = {
    upi: paidOrders.filter(order => order.payment_method === 'upi').reduce((sum, order) => sum + order.total_amount, 0),
    wallet: paidOrders.filter(order => order.payment_method === 'wallet').reduce((sum, order) => sum + order.total_amount, 0),
    cod: paidOrders.filter(order => order.payment_method === 'cod').reduce((sum, order) => sum + order.total_amount, 0),
  };

  const topItems = state.orders
    .flatMap(order => order.items)
    .reduce((acc: any, item) => {
      const key = item.menu_item?.name || 'Unknown';
      if (!acc[key]) {
        acc[key] = { name: key, quantity: 0, revenue: 0 };
      }
      acc[key].quantity += item.quantity;
      acc[key].revenue += item.price * item.quantity;
      return acc;
    }, {});

  const sortedItems = Object.values(topItems).sort((a: any, b: any) => b.revenue - a.revenue).slice(0, 5);

  const periods = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="h-6 w-6 text-gray-600" />
              </button>
              <h1 className="text-xl font-bold text-gray-800">Payment Reports</h1>
            </div>
            <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-colors">
              <Download className="h-4 w-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-7xl mx-auto">
          {/* Period Selection */}
          <div className="mb-6">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {periods.map((period) => (
                <button
                  key={period.value}
                  onClick={() => setSelectedPeriod(period.value)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    selectedPeriod === period.value
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>

          {/* Revenue Summary Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Revenue</p>
                  <p className="text-2xl font-bold text-green-600">₹{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-600">+12.5%</span>
                <span className="text-gray-500 ml-1">vs last period</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Paid Orders</p>
                  <p className="text-2xl font-bold text-blue-600">{paidOrders.length}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="h-4 w-4 text-blue-500 mr-1" />
                <span className="text-blue-600">+8.2%</span>
                <span className="text-gray-500 ml-1">vs last period</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Avg Order Value</p>
                  <p className="text-2xl font-bold text-purple-600">₹{avgOrderValue}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <TrendingUp className="h-4 w-4 text-purple-500 mr-1" />
                <span className="text-purple-600">+5.1%</span>
                <span className="text-gray-500 ml-1">vs last period</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pending Payments</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {state.orders.filter(order => order.payment_status === 'pending').length}
                  </p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-orange-600">₹{state.orders.filter(order => order.payment_status === 'pending').reduce((sum, order) => sum + order.total_amount, 0)}</span>
                <span className="text-gray-500 ml-1">total pending</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Payment Method Breakdown */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Payment Method Breakdown</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-500 w-4 h-4 rounded-full"></div>
                    <span className="font-medium text-gray-800">UPI Payments</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₹{paymentMethods.upi.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">
                      {totalRevenue > 0 ? Math.round((paymentMethods.upi / totalRevenue) * 100) : 0}%
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-500 w-4 h-4 rounded-full"></div>
                    <span className="font-medium text-gray-800">Digital Wallet</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-600">₹{paymentMethods.wallet.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">
                      {totalRevenue > 0 ? Math.round((paymentMethods.wallet / totalRevenue) * 100) : 0}%
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-orange-500 w-4 h-4 rounded-full"></div>
                    <span className="font-medium text-gray-800">Cash on Delivery</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-orange-600">₹{paymentMethods.cod.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">
                      {totalRevenue > 0 ? Math.round((paymentMethods.cod / totalRevenue) * 100) : 0}%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Selling Items */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Top Selling Items</h3>
              
              <div className="space-y-4">
                {sortedItems.map((item: any, index) => (
                  <div key={item.name} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-purple-100 text-purple-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.quantity} sold</p>
                      </div>
                    </div>
                    <p className="font-bold text-gray-800">₹{item.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="mt-8 bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Transactions</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">Order #</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">Customer</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">Method</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {paidOrders.slice(0, 10).map((order) => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">#{order.queue_number}</td>
                      <td className="py-3 px-4">{order.user?.name}</td>
                      <td className="py-3 px-4 font-semibold">₹{order.total_amount}</td>
                      <td className="py-3 px-4 capitalize">{order.payment_method}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.payment_status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-orange-100 text-orange-800'
                        }`}>
                          {order.payment_status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(order.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}