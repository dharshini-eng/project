import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Wallet, DollarSign, Check } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface PaymentProps {
  onBack: () => void;
  onPaymentComplete: () => void;
}

export default function Payment({ onBack, onPaymentComplete }: PaymentProps) {
  const { state, dispatch } = useApp();
  const [selectedPayment, setSelectedPayment] = useState<'upi' | 'wallet' | 'cod'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const subtotal = state.cart.reduce((sum, item) => sum + (item.menu_item.price * item.quantity), 0);
  const deliveryCharges = 10;
  const total = subtotal + deliveryCharges;

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create order
    const newOrder = {
      id: Date.now().toString(),
      user_id: state.user!.id,
      queue_number: state.currentQueueNumber,
      total_amount: total,
      payment_method: selectedPayment,
      payment_status: selectedPayment === 'cod' ? 'pending' : 'completed',
      order_status: 'placed' as const,
      delivery_charges: deliveryCharges,
      items: state.cart.map(item => ({
        id: Date.now().toString() + Math.random(),
        order_id: Date.now().toString(),
        menu_item_id: item.menu_item.id,
        quantity: item.quantity,
        price: item.menu_item.price,
        menu_item: item.menu_item
      })),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      user: {
        name: state.user!.name,
        college_id: state.user!.college_id!,
        mobile: state.user!.mobile!
      }
    };

    dispatch({ type: 'ADD_ORDER', payload: newOrder });
    dispatch({ type: 'CLEAR_CART' });
    
    setIsProcessing(false);
    setIsCompleted(true);
    
    setTimeout(() => {
      onPaymentComplete();
    }, 2000);
  };

  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI Payment',
      description: 'Pay using Google Pay, PhonePe, Paytm',
      icon: CreditCard,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'wallet',
      name: 'Digital Wallet',
      description: 'Use your digital wallet balance',
      icon: Wallet,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when you receive your order',
      icon: DollarSign,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Payment Successful!</h2>
          <p className="text-gray-600 mb-6">Your order has been placed successfully</p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Order Number</p>
            <p className="text-xl font-bold text-blue-600">#{state.currentQueueNumber}</p>
          </div>
          <p className="text-sm text-gray-500">
            Redirecting to queue token...
          </p>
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
            <h1 className="text-xl font-bold text-gray-800">Payment</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Payment Methods */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-6">Choose Payment Method</h2>
                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id as any)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedPayment === method.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`bg-gradient-to-r ${method.color} p-3 rounded-full`}>
                          <method.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{method.name}</h3>
                          <p className="text-gray-600 text-sm">{method.description}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 ${
                          selectedPayment === method.id
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        }`}>
                          {selectedPayment === method.id && (
                            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedPayment === 'upi' && (
                  <div className="mt-6 bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2">UPI Payment</h3>
                    <p className="text-green-700 text-sm">
                      You will be redirected to your UPI app to complete the payment securely.
                    </p>
                  </div>
                )}

                {selectedPayment === 'wallet' && (
                  <div className="mt-6 bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">Digital Wallet</h3>
                    <p className="text-blue-700 text-sm">
                      Payment will be deducted from your connected digital wallet.
                    </p>
                  </div>
                )}

                {selectedPayment === 'cod' && (
                  <div className="mt-6 bg-orange-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-orange-800 mb-2">Cash on Delivery</h3>
                    <p className="text-orange-700 text-sm">
                      Please keep exact change ready. Payment due on delivery: ₹{total}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4">
                  {state.cart.map((item) => (
                    <div key={item.menu_item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.menu_item.name} x{item.quantity}
                      </span>
                      <span className="text-gray-800">₹{item.menu_item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <hr className="my-4" />
                
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Charges</span>
                    <span>₹{deliveryCharges}</span>
                  </div>
                  <hr className="my-3" />
                  <div className="flex justify-between text-lg font-semibold text-gray-800">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className={`w-full mt-6 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    isProcessing
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-md hover:shadow-lg'
                  }`}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    `Pay ₹${total}`
                  )}
                </button>

                <div className="mt-4 text-center">
                  <p className="text-gray-500 text-xs">
                    🔒 Your payment information is secure and encrypted
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}