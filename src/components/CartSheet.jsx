import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from '@/components/ui/use-toast';
import ImageWithLoader from '@/components/ImageWithLoader';

const CartSheet = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    toast({
      title: "🚧 Checkout",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };
  
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-[100]"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-bold text-black">Shopping Cart</h2>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-6 w-6" />
              </Button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex-grow flex items-center justify-center">
                <p className="text-gray-500">Your cart is empty.</p>
              </div>
            ) : (
              <div className="flex-grow overflow-y-auto p-6">
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-start space-x-4">
                      <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                         <ImageWithLoader
                            src="https://images.unsplash.com/photo-1556713300-38f9ab6dce30"
                            alt={item.title}
                            className="w-full h-full object-cover"
                         />
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-semibold text-black">{item.title}</h3>
                        <p className="text-sm text-gray-500">{item.type}</p>
                        <p className="text-lg font-bold text-green-600">${item.price}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border rounded-md">
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="px-2">{item.quantity}</span>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => removeFromCart(item.id)}>
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cartItems.length > 0 && (
              <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-black">Subtotal</span>
                  <span className="text-2xl font-bold text-green-600">${getTotalPrice().toFixed(2)}</span>
                </div>
                <Button onClick={handleCheckout} className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg">
                  Proceed to Checkout
                </Button>
                 <Button variant="link" className="w-full mt-2 text-red-600" onClick={clearCart}>
                    Clear Cart
                </Button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartSheet;