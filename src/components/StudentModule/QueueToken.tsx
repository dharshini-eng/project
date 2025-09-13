import React from 'react';
import { ArrowLeft, Clock, Users, CheckCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface QueueTokenProps {
  onBack: () => void;
}

export default function QueueToken({ onBack }: QueueTokenProps) {
  const { state } = useApp();
  
  // Get the most recent order for this user
  const userOrders = state.orders.filter(order => order.user_id === state.user?.id);
  const latestOrder = userOrders[userOrders.length - 1];
  
  if (!latestOrder) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="h-6 w-6 text-gray-600" />
              </button>
              <h1 className="text-xl font-bold text-gray-800">Queue Token</h1>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto text-center">
            <p className="text-gray-600">No recent orders found. Please place an order first.</p>
          </div>
        </div>
      </div>
    );
  }

  const estimatedWaitTime = Math.max(0, (latestOrder.queue_number - state.queueSettings.currentServing) * 5);
  const isReady = latestOrder.order_status === 'ready';
  const isCompleted = latestOrder.order_status === 'completed';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="h-6 w-6 text-gray-600" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Queue Token</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Queue Token Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${
              isCompleted ? 'bg-green-100' : isReady ? 'bg-orange-100' : 'bg-blue-100'
            }`}>
              {isCompleted ? (
                <CheckCircle className="h-12 w-12 text-green-600" />
              ) : (
                <Clock className={`h-12 w-12 ${isReady ? 'text-orange-600' : 'text-blue-600'}`} />
              )}
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Token #{latestOrder.queue_number}
            </h2>
            
            <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-6 ${
              isCompleted ? 'bg-green-100 text-green-800' :
              isReady ? 'bg-orange-100 text-orange-800' :
              latestOrder.order_status === 'preparing' ? 'bg-yellow-100 text-yellow-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {isCompleted ? 'Order Completed' :
               isReady ? 'Ready for Pickup' :
               latestOrder.order_status === 'preparing' ? 'Being Prepared' :
               'Order Placed'}
            </div>

            {!isCompleted && !isReady && (
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Currently Serving</span>
                  <span className="font-semibold text-gray-800">#{state.queueSettings.currentServing}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Your Position</span>
                  <span className="font-semibold text-blue-600">
                    {Math.max(0, latestOrder.queue_number - state.queueSettings.currentServing)} orders ahead
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Estimated Wait</span>
                  <span className="font-semibold text-orange-600">
                    {estimatedWaitTime > 0 ? `${estimatedWaitTime} minutes` : 'Almost ready!'}
                  </span>
                </div>
              </div>
            )}

            {isReady && (
              <div className="bg-orange-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-orange-800 mb-2">🎉 Your Order is Ready!</h3>
                <p className="text-orange-700 text-sm">
                  Please proceed to the pickup counter to collect your order.
                </p>
              </div>
            )}

            {isCompleted && (
              <div className="bg-green-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-green-800 mb-2">✅ Order Completed</h3>
                <p className="text-green-700 text-sm">
                  Thank you for your order! We hope you enjoyed your meal.
                </p>
              </div>
            )}

            <div className="border-t pt-4">
              <div className="text-left space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Order Total</span>
                  <span className="font-semibold">₹{latestOrder.total_amount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Payment</span>
                  <span className={`font-semibold ${
                    latestOrder.payment_status === 'completed' ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {latestOrder.payment_status === 'completed' ? 'Paid' : 'Pending'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Items</span>
                  <span className="font-semibold">{latestOrder.items.length} items</span>
                </div>
              </div>
            </div>
          </div>

          {/* Queue Status */}
          {!isCompleted && (
            <div className="mt-6 bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2 text-blue-600" />
                Queue Status
              </h3>
              
              <div className={`p-4 rounded-lg ${state.queueSettings.isPaused ? 'bg-red-50' : 'bg-green-50'}`}>
                <div className="flex items-center justify-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${state.queueSettings.isPaused ? 'bg-red-500' : 'bg-green-500'}`}></div>
                  <span className={`font-medium ${state.queueSettings.isPaused ? 'text-red-800' : 'text-green-800'}`}>
                    {state.queueSettings.isPaused ? 'Queue Paused' : 'Queue Active'}
                  </span>
                </div>
                {state.queueSettings.isPaused && (
                  <p className="text-red-700 text-sm text-center mt-2">
                    Service temporarily paused. Please wait for updates.
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <button
              onClick={onBack}
              className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}