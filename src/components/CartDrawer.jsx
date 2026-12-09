import React from 'react';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, onCheckout }) {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-slideLeft">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-basket-shopping text-[#E9004B] text-lg"></i>
            <h3 className="font-['Quicksand'] font-bold text-xl text-[#181818]">Your Cart</h3>
            <span className="text-xs bg-pink-100 text-[#E9004B] font-bold px-2.5 py-0.5 rounded-full ml-1">
              {cart.reduce((cnt, itm) => cnt + itm.quantity, 0)} items
            </span>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Cart Item List */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-400">
              <i className="fa-solid fa-cart-shopping text-5xl text-gray-200"></i>
              <p className="text-sm">Your cart is currently empty.</p>
              <button onClick={onClose} className="btn-outline !text-xs !py-2 !px-5">
                Explore Menu
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={item.id}
                className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-16 h-16 rounded-xl object-cover bg-white" 
                />

                <div className="flex-1 min-w-0">
                  <h4 className="font-['Quicksand'] font-bold text-sm text-[#181818] truncate">
                    {item.title}
                  </h4>
                  <div className="text-xs text-[#E9004B] font-bold mt-0.5">
                    KSh {item.price.toLocaleString()}
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-3 mt-2">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs text-gray-600 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-gray-700">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => onRemoveItem(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
                >
                  <i className="fa-regular fa-trash-can text-sm"></i>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer with Subtotal and Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-['Quicksand'] font-bold text-gray-600">Subtotal:</span>
              <span className="font-['Quicksand'] font-bold text-2xl text-[#E9004B]">
                KSh {total.toLocaleString()}
              </span>
            </div>

            <button 
              onClick={onCheckout}
              className="w-full btn-primary !py-3.5 justify-center shadow-lg shadow-pink-500/20 text-base"
            >
              Checkout Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
