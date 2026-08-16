import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { X, Trash2, ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export const CartModal = () => {
  const {
    cart,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    createOrder,
    setIsAuthOpen
  } = useStore();

  const { currentUser } = useAuth();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [shippingAddress, setShippingAddress] = useState(
    '#128 St 2004, Phnom Penh, Cambodia'
  );
  const [paymentMethod, setPaymentMethod] = useState('Credit Card / ABA Pay');
  const [orderCompletedId, setOrderCompletedId] = useState(null);

  if (!isCartOpen) return null;

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert('Please log in to place an order.');
      setIsAuthOpen(true);
      return;
    }

    if (!shippingAddress) {
      alert('Please provide a valid shipping address.');
      return;
    }

    const newOrder = createOrder({
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      shippingAddress,
      paymentMethod
    });

    setOrderCompletedId(newOrder.id);
    setIsCheckingOut(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-l border-slate-200">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-black text-slate-900">Your Cart</h3>
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            onClick={() => {
              setIsCartOpen(false);
              setIsCheckingOut(false);
              setOrderCompletedId(null);
            }}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderCompletedId ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
              <h4 className="text-2xl font-black text-slate-900">Order Confirmed!</h4>
              <p className="text-sm text-slate-600">
                Your order ID is <strong className="text-slate-900">{orderCompletedId}</strong>.
              </p>
              <p className="text-xs text-slate-500">
                A confirmation has been sent to your email. You can track this order in your customer dashboard.
              </p>
              <button
                onClick={() => {
                  setOrderCompletedId(null);
                  setIsCartOpen(false);
                }}
                className="bg-indigo-600 text-white font-bold text-sm px-6 py-2.5 rounded-lg shadow-xs hover:bg-indigo-700 mt-4 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="text-base font-bold text-slate-800">Your cart is empty</h4>
              <p className="text-xs text-slate-500">Explore our books catalog and add your favorite reads!</p>
            </div>
          ) : isCheckingOut ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-2">
              <h4 className="text-base font-bold text-slate-900 border-b pb-2">
                Checkout & Shipping
              </h4>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  disabled
                  value={currentUser ? currentUser.name : 'Guest Customer'}
                  className="w-full bg-slate-100 border border-slate-200 rounded-lg p-2.5 text-sm text-slate-600 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Shipping Address *
                </label>
                <textarea
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  required
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >
                  <option value="Credit Card / ABA Pay">Credit Card / ABA Pay</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Place Order (${cartTotal.toFixed(2)})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="w-full text-xs text-slate-500 hover:text-slate-800 font-semibold mt-3 text-center cursor-pointer"
                >
                  &larr; Back to Cart Items
                </button>
              </div>
            </form>
          ) : (
            cart.map(item => (
              <div
                key={item.book.id}
                className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200"
              >
                <img
                  src={item.book.image}
                  alt={item.book.title}
                  className="w-16 h-20 object-cover rounded-md border border-slate-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 truncate">
                    {item.book.title}
                  </h4>
                  <p className="text-xs text-slate-500">By {item.book.author}</p>
                  <p className="text-sm font-black text-indigo-600 mt-1">
                    ${item.book.price.toFixed(2)}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeFromCart(item.book.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded-md cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center border border-slate-300 rounded-lg bg-white">
                    <button
                      onClick={() => updateCartQuantity(item.book.id, item.quantity - 1)}
                      className="px-2 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-l-lg"
                    >
                      -
                    </button>
                    <span className="px-2 text-xs font-bold text-slate-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(item.book.id, item.quantity + 1)}
                      className="px-2 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-r-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary Bar */}
        {!orderCompletedId && !isCheckingOut && cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-semibold">Subtotal</span>
              <span className="font-extrabold text-slate-900">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-semibold">Shipping</span>
              <span className="font-bold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between items-center text-base font-black border-t border-slate-200 pt-2">
              <span className="text-slate-900">Total</span>
              <span className="text-indigo-600 text-xl">${cartTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={() => {
                if (!currentUser) {
                  alert('Please login first to proceed with checkout.');
                  setIsAuthOpen(true);
                  return;
                }
                setIsCheckingOut(true);
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
