import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { MENU_ITEMS, MENU_CATEGORIES } from '../constants/menu';

const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Menu - Mysuru Cafe</title>
        <meta name="description" content="Explore our authentic South Indian menu featuring premium filter coffee and traditional tiffin items." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Handcrafted flavors that celebrate South Indian tradition.
          </motion.p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-12 bg-coffee-dark border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {MENU_CATEGORIES.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gold text-coffee-dark'
                    : 'bg-coffee-light/50 text-cream hover:bg-coffee-light border border-gold/20'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card hover className="h-full overflow-hidden flex flex-col">
                  <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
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
                  <div className="flex justify-between items-center pt-4 border-t border-gold/20">
                    <span className="text-gold font-bold text-lg">₹{item.price}</span>
                    <div className="flex gap-1">
                      {Array.from({ length: item.spiceLevel }).map((_, i) => (
                        <span key={i} className="text-red-500">🌶️</span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Menu;
