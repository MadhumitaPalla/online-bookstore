import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function CartView() {
  const { cart, updateQuantity, removeFromCart, clearCart, getCartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    alert("🎉 Order placed successfully! Thank you for purchasing from My Bookstore.");
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm max-w-md mx-auto mt-10">
        <span className="text-5xl">🛒</span>
        <h3 className="text-lg font-bold text-gray-800 mt-4">Your Cart is Empty</h3>
        <p className="text-sm text-gray-500 mt-1 max-w-xs mx-auto">Looks like you haven't added any books to your shopping collection yet.</p>
        <Link to="/" className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm">
          Browse Library
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
      {/* Items Shopping Column */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">Review Items ({cart.length})</h2>
          <button onClick={clearCart} className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors">🗑️ Empty Cart</button>
        </div>

        <div className="space-y-3">
          {cart.map((item) => (
            <div key={item._id} className="flex items-center justify-between bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex-1 min-w-0 pr-4">
                <h4 className="font-bold text-gray-900 truncate text-base">{item.title}</h4>
                <p className="text-xs text-gray-500 italic">by {item.author}</p>
                <span className="inline-block mt-1 text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{item.category}</span>
              </div>

              {/* Quantity Incrementor controls */}
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 overflow-hidden">
                  <button onClick={() => updateQuantity(item._id, -1)} className="px-2.5 py-1 text-gray-600 hover:bg-gray-200 font-bold transition-colors text-sm">-</button>
                  <span className="px-3 py-1 font-bold text-gray-800 text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, 1)} className="px-2.5 py-1 text-gray-600 hover:bg-gray-200 font-bold transition-colors text-sm">+</button>
                </div>

                <div className="text-right w-24">
                  <p className="font-extrabold text-gray-900 text-base">₹{item.price * item.quantity}</p>
                  <p className="text-[10px] text-gray-400">₹{item.price} each</p>
                </div>

                <button onClick={() => removeFromCart(item._id)} className="text-gray-400 hover:text-red-500 p-1 rounded-md transition-colors text-sm ml-2" title="Remove Entry">❌</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Bill Summary Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm h-fit space-y-4">
        <h3 className="font-bold text-gray-900 text-lg border-b border-gray-100 pb-3">Bill Summary</h3>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Subtotal Items</span>
            <span className="font-semibold text-gray-900">₹{getCartTotal()}</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated GST / Taxes</span>
            <span className="font-semibold text-green-600">FREE</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping / Delivery</span>
            <span className="font-semibold text-green-600">FREE</span>
          </div>
          <div className="border-t border-gray-100 pt-3 flex justify-between items-center mt-2">
            <span className="font-bold text-gray-900 text-base">Grand Total</span>
            <span className="font-black text-gray-900 text-xl">₹{getCartTotal()}</span>
          </div>
        </div>

        <button 
          onClick={handleCheckout}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-md shadow-blue-100 mt-4 cursor-pointer"
        >
          Confirm & Place Order
        </button>
        
        {/* FIXED LINE HERE: Properly closed the Link tag instead of header */}
        <Link to="/" className="block text-center text-xs font-semibold text-gray-400 hover:text-blue-600 transition-colors mt-2">
          ← Continue Browsing
        </Link>
      </div>
    </div>
  );
}

export default CartView;