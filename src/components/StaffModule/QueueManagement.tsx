import React from 'react';
import { ArrowLeft, Play, Pause, SkipForward, Users, Clock, Settings } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface QueueManagementProps {
  onBack: () => void;
}

export default function QueueManagement({ onBack }: QueueManagementProps) {
  const { state, dispatch } = useApp();
  
  const activeOrders = state.orders.filter(order => !['completed', 'cancelled'].includes(order.order_status));
  const readyOrders = state.orders.filter(order => order.order_status === 'ready');
  const preparingOrders = state.orders.filter(order => order.order_status === 'preparing');

  const toggleQueue = () => {
    dispatch({
      type: 'UPDATE_QUEUE_SETTINGS',
      payload: { isPaused: !state.queueSettings.isPaused }
    });
  };

  const nextOrder = () => {
    const nextNumber = state.queueSettings.currentServing + 1;
    dispatch({
      type: 'UPDATE_QUEUE_SETTINGS',
      payload: { currentServing: nextNumber }
    });
  };

  const updateWaitTime = (minutes: number) => {
    dispatch({
      type: 'UPDATE_QUEUE_SETTINGS',
      payload: { estimatedWaitTime: minutes }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="h-6 w-6 text-gray-600" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Queue Management</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Queue Control Panel */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Queue Control Panel</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {/* Current Status */}
              <div className="text-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  state.queueSettings.isPaused ? 'bg-red-100' : 'bg-green-100'
                }`}>
                  {state.queueSettings.isPaused ? (
                    <Pause className={`h-10 w-10 text-red-600`} />
                  ) : (
                    <Play className={`h-10 w-10 text-green-600`} />
                  )}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Queue Status</h3>
                <p className={`text-lg font-bold ${state.queueSettings.isPaused ? 'text-red-600' : 'text-green-600'}`}>
                  {state.queueSettings.isPaused ? 'Paused' : 'Active'}
                </p>
              </div>

              {/* Currently Serving */}
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Currently Serving</h3>
                <p className="text-2xl font-bold text-blue-600">#{state.queueSettings.currentServing}</p>
              </div>

              {/* Estimated Wait Time */}
              <div className="text-center">
                <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-10 w-10 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Avg Wait Time</h3>
                <p className="text-2xl font-bold text-orange-600">{state.queueSettings.estimatedWaitTime} min</p>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={toggleQueue}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                  state.queueSettings.isPaused
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                {state.queueSettings.isPaused ? (
                  <>
                    <Play className="h-5 w-5" />
                    <span>Resume Queue</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-5 w-5" />
                    <span>Pause Queue</span>
                  </>
                )}
              </button>

              <button
                onClick={nextOrder}
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <SkipForward className="h-5 w-5" />
                <span>Next Order</span>
              </button>
            </div>
          </div>

          {/* Queue Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Active Orders</h3>
              <p className="text-3xl font-bold text-blue-600">{activeOrders.length}</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Preparing</h3>
              <p className="text-3xl font-bold text-yellow-600">{preparingOrders.length}</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Ready</h3>
              <p className="text-3xl font-bold text-green-600">{readyOrders.length}</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Served</h3>
              <p className="text-3xl font-bold text-purple-600">{state.queueSettings.currentServing - 1}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Queue Settings */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Settings className="h-5 w-5 mr-2 text-purple-600" />
                Queue Settings
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Wait Time (minutes)
                  </label>
                  <div className="flex space-x-2">
                    {[10, 15, 20, 25, 30].map((time) => (
                      <button
                        key={time}
                        onClick={() => updateWaitTime(time)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          state.queueSettings.estimatedWaitTime === time
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {time}m
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quick Actions
                  </label>
                  <div className="space-y-2">
                    <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-left">
                      Skip Current Order
                    </button>
                    <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-left">
                      Reset Queue Counter
                    </button>
                    <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-left">
                      Send Broadcast Message
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Queue */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Active Queue</h3>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {activeOrders
                  .sort((a, b) => a.queue_number - b.queue_number)
                  .map((order) => (
                  <div
                    key={order.id}
                    className={`p-4 rounded-lg border-2 ${
                      order.queue_number === state.queueSettings.currentServing
                        ? 'border-blue-500 bg-blue-50'
                        : order.order_status === 'ready'
                        ? 'border-green-300 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-gray-800">
                          #{order.queue_number}
                          {order.queue_number === state.queueSettings.currentServing && (
                            <span className="ml-2 text-blue-600 text-sm">(Current)</span>
                          )}
                        </h4>
                        <p className="text-sm text-gray-600">{order.user?.name}</p>
                        <p className="text-xs text-gray-500">
                          {order.items.length} items • ₹{order.total_amount}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.order_status === 'placed' ? 'bg-blue-100 text-blue-800' :
                          order.order_status === 'preparing' ? 'bg-yellow-100 text-yellow-800' :
                          order.order_status === 'ready' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          {Math.max(0, (order.queue_number - state.queueSettings.currentServing) * 5)} min
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {activeOrders.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                    <p>No active orders in queue</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}