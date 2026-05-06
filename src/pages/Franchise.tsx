import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Shield, X } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Franchise: React.FC = () => {
  const [showInquiry, setShowInquiry] = useState(false);

  return (
    <>
      <Helmet>
        <title>Franchise Opportunity - Mysuru Cafe</title>
        <meta name="description" content="Join 50+ franchise partners building profitable businesses with Mysuru Cafe." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Brew Your Own Legacy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Join 50+ franchise partners across India building profitable, purpose-driven businesses with Mysuru Cafe.
          </motion.p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-cream text-center mb-16">Why Partner With Us?</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: TrendingUp,
                title: 'Proven Business Model',
                text: '37 years of operational excellence and 50+ thriving franchises across India.'
              },
              {
                icon: Users,
                title: 'Full Training & Support',
                text: 'Comprehensive training, ongoing marketing support, and operational guidance.'
              },
              {
                icon: Shield,
                title: 'Established Brand Trust',
                text: 'Leverage our premium brand reputation and loyal customer base.'
              },
            ].map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card hover className="h-full text-center">
                    <Icon size={48} className="mx-auto text-gold mb-4" />
                    <h3 className="font-display text-2xl font-bold text-cream mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-cream/70">{benefit.text}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-gold/10 border border-gold/30 rounded-lg p-8 text-center mb-12">
            <h3 className="font-display text-3xl font-bold text-gold mb-4">Investment Range</h3>
            <p className="text-cream text-xl mb-2">₹15 Lakhs to ₹25 Lakhs</p>
            <p className="text-cream/70">Includes setup, initial inventory, and 3 months operational support</p>
          </div>

          <div className="text-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => setShowInquiry(true)}
            >
              Inquire About Franchise
            </Button>
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      {showInquiry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setShowInquiry(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-coffee-dark rounded-lg max-w-md w-full p-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl font-bold text-cream">Franchise Inquiry</h3>
              <button onClick={() => setShowInquiry(false)} className="text-cream/70 hover:text-cream">
                <X size={24} />
              </button>
            </div>

            <form className="space-y-4">
              <Input label="Full Name" placeholder="Your name" />
              <Input label="Email" type="email" placeholder="your@email.com" />
              <Input label="Phone" placeholder="Your phone number" />
              <Input label="City" placeholder="Interested city" />
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Investment Budget</label>
                <select className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream focus:outline-none focus:ring-2 focus:ring-gold">
                  <option>Select budget range</option>
                  <option>₹10-15L</option>
                  <option>₹15-25L</option>
                  <option>₹25-40L</option>
                  <option>₹40L+</option>
                </select>
              </div>
              <textarea
                placeholder="Tell us about yourself"
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <Button variant="primary" fullWidth size="lg">
                Submit Inquiry
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Franchise;
