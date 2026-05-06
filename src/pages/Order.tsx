import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../constants/menu';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';

const Order: React.FC = () => {
  const { items, addItem, updateQuantity, clearCart, total } = useCart();
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [showCheckout, setShowCheckout] = useState(false);

  const handleAddToCart = (itemId: string) => {
    const item = MENU_ITEMS.find(i => i.id === itemId);
    if (item) {
      const qty = quantities[itemId] || 1;
      addItem(item, qty);
      setQuantities({ ...quantities, [itemId]: 1 });
    }
  };

  return (
    <>
      <Helmet>
        <title>Order Online - Mysuru Cafe</title>
        <meta name="description" content="Order fresh Mysuru Cafe meals and filter coffee for delivery or pickup." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Order Online
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Hot filter coffee and fresh tiffin delivered within 30 minutes.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Menu Items */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl font-bold text-cream mb-8">Browse Menu</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {MENU_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="h-full flex flex-col">
                      <div className="relative w-full h-40 mb-4 overflow-hidden rounded-lg">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        {item.tag && (
                          <Badge variant="gold" size="sm" className="absolute top-3 left-3">
                            {item.tag}
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-cream mb-2">
                        {item.name}
                      </h3>
                      <p className="text-cream/70 text-sm mb-4 flex-grow">{item.description}</p>
                      <div className="flex justify-between items-center mb-4 border-t border-gold/20 pt-4">
                        <span className="text-gold font-bold text-lg">₹{item.price}</span>
                        <div className="flex gap-1">
                          {Array.from({ length: item.spiceLevel }).map((_, i) => (
                            <span key={i} className="text-red-500">🌶️</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          min="1"
                          value={quantities[item.id] || 1}
                          onChange={(e) => setQuantities({ ...quantities, [item.id]: Number(e.target.value) })}
                          className="w-16 px-2 py-2 rounded bg-coffee/50 border border-gold/30 text-cream text-center"
                        />
                        <Button
                          variant="primary"
                          size="sm"
                          fullWidth
                          onClick={() => handleAddToCart(item.id)}
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Cart Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-32">
                <h2 className="font-display text-2xl font-bold text-cream mb-6 flex items-center gap-2">
                  <ShoppingBag size={24} />
                  Cart
                </h2>

                {items.length === 0 ? (
                  <p className="text-cream/70 text-center py-8">Your cart is empty</p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                      {items.map((cartItem) => (
                        <div key={cartItem.item.id} className="flex justify-between items-start gap-4 border-b border-gold/20 pb-4">
                          <div className="flex-grow">
                            <h3 className="font-semibold text-cream text-sm">{cartItem.item.name}</h3>
                            <p className="text-gold text-sm font-bold">₹{cartItem.item.price} x {cartItem.quantity}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                              className="p-1 hover:bg-coffee-light rounded"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-6 text-center text-cream">{cartItem.quantity}</span>
                            <button
                              onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                              className="p-1 hover:bg-coffee-light rounded"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-gold/20 pt-6 space-y-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span className="text-cream">Total:</span>
                        <span className="text-gold">₹{total}</span>
                      </div>
                      <Button
                        variant="primary"
                        fullWidth
                        onClick={() => setShowCheckout(true)}
                      >
                        Checkout
                      </Button>
                      <Button
                        variant="ghost"
                        fullWidth
                        onClick={clearCart}
                      >
                        Clear Cart
                      </Button>
                    </div>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Checkout Modal */}
      {showCheckout && items.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setShowCheckout(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-coffee-dark rounded-lg max-w-md w-full p-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl font-bold text-cream">Checkout</h3>
              <button onClick={() => setShowCheckout(false)} className="text-cream/70 hover:text-cream">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4 mb-8">
              <Input label="Full Name" placeholder="Your name" />
              <Input label="Email" type="email" placeholder="your@email.com" />
              <Input label="Phone" placeholder="Your phone number" />
              <Input label="Delivery Address" placeholder="Your address" />
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Payment Method</label>
                <select className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream focus:outline-none focus:ring-2 focus:ring-gold">
                  <option>Cash on Delivery</option>
                  <option>UPI</option>
                  <option>Card</option>
                </select>
              </div>
            </div>

            <div className="border-t border-gold/20 pt-4 mb-4">
              <div className="flex justify-between text-lg font-bold mb-2">
                <span>Total:</span>
                <span className="text-gold">₹{total}</span>
              </div>
              <p className="text-cream/60 text-sm">Delivery: Free (30 mins)</p>
            </div>

            <Button variant="primary" fullWidth size="lg">
              Place Order
            </Button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Order;
