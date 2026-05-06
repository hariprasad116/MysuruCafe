import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Briefcase, Heart, Star, X } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Events: React.FC = () => {
  const [showInquiry, setShowInquiry] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const services = [
    {
      icon: Briefcase,
      title: 'Corporate Catering',
      description: 'From team lunches to conference meals, we bring authentic South Indian hospitality to your workplace.',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=80',
    },
    {
      icon: Heart,
      title: 'Wedding & Celebrations',
      description: 'Make your special moments memorable with our curated catering and premium service.',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700&q=80',
    },
    {
      icon: Star,
      title: 'Cultural Events',
      description: 'Celebrate Indian heritage with our authentic cuisine and traditional hospitality services.',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Events & Catering - Mysuru Cafe</title>
        <meta name="description" content="Premium South Indian catering for corporate events, weddings, and celebrations." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            We Bring Mysuru to Your Celebration
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Corporate events, weddings, cultural gatherings — curated South Indian hospitality at scale.
          </motion.p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card hover className="h-full overflow-hidden cursor-pointer" onClick={() => {
                    setSelectedService(service.title);
                    setShowInquiry(true);
                  }}>
                    <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <Icon size={40} className="text-gold mb-4" />
                    <h3 className="font-display text-2xl font-bold text-cream mb-3">
                      {service.title}
                    </h3>
                    <p className="text-cream/70 mb-6">{service.description}</p>
                    <Button variant="outline" fullWidth>
                      Learn More
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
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
              <h3 className="font-display text-2xl font-bold text-cream">Event Inquiry</h3>
              <button onClick={() => setShowInquiry(false)} className="text-cream/70 hover:text-cream">
                <X size={24} />
              </button>
            </div>

            <form className="space-y-4">
              <Input label="Full Name" placeholder="Your name" />
              <Input label="Email" type="email" placeholder="your@email.com" />
              <Input label="Phone" placeholder="Your phone number" />
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Service Type</label>
                <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream focus:outline-none focus:ring-2 focus:ring-gold">
                  <option>Corporate Catering</option>
                  <option>Wedding & Celebrations</option>
                  <option>Cultural Events</option>
                </select>
              </div>
              <Input label="Event Date" type="date" />
              <Input label="Expected Guests" type="number" placeholder="Number of guests" />
              <textarea
                placeholder="Tell us about your event"
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <Button variant="primary" fullWidth size="lg">
                Send Inquiry
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Events;
