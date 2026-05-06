import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import RevealText from '../components/animations/RevealText';
import ParallaxImage from '../components/animations/ParallaxImage';
import SteamEffect from '../components/animations/SteamEffect';
import CountUp from '../components/animations/CountUp';
import { TESTIMONIALS } from '../constants/testimonials';
import { MENU_ITEMS } from '../constants/menu';

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Mysuru Cafe - Authentic South Indian Coffee & Cuisine</title>
        <meta
          name="description"
          content="Experience authentic Mysuru filter coffee, South Indian breakfast, and premium hospitality. Brewing tradition since 1987."
        />
        <meta property="og:title" content="Mysuru Cafe - Premium South Indian Hospitality" />
        <meta
          property="og:description"
          content="Authentic Mysuru taste, brewed with tradition. Since 1987."
        />
        <meta property="og:image" content="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=90" />
      </Helmet>

      {/* Section 1: Hero */}
      <section className="relative h-screen w-full overflow-hidden bg-coffee-dark">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=90"
          alt="Filter coffee and South Indian breakfast"
          speed={0.3}
          className="absolute inset-0 h-full w-full"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-coffee-dark/80" />

        {/* Steam Effect */}
        <SteamEffect />

        {/* Hero Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <RevealText
              text="Authentic Mysuru Taste, Brewed With Tradition."
              className="font-display text-5xl md:text-7xl font-bold text-cream mb-6 leading-tight"
              staggerDelay={0.08}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-body text-lg md:text-xl text-warm mb-12 max-w-2xl"
          >
            Since 1987 — Filter Coffee, South Indian Breakfasts, and Memories That Last.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Button variant="primary" size="lg">
              Explore Our Menu
            </Button>
            <Button variant="outline" size="lg">
              Reserve a Table
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} className="text-gold" />
        </motion.div>
      </section>

      {/* Section 2: Heritage */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">
              Born in the Heart of Mysuru
            </h2>
            <p className="text-cream/70 text-lg max-w-2xl mx-auto">
              Founded in 1987 by a family with 3 generations of traditional South Indian cooking. The original recipe for our filter coffee decoction has never changed.
            </p>
          </motion.div>

          {/* Heritage Timeline */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { year: '1987', event: 'Founded' },
              { year: '1995', event: 'First Branch' },
              { year: '2003', event: '100K+ Customers' },
              { year: '2010', event: 'Franchise Launch' },
              { year: '2019', event: 'National Expansion' },
              { year: '2024', event: '50+ Branches' },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Card className="h-full">
                  <div className="font-display text-2xl md:text-3xl font-bold text-gold mb-2">
                    {milestone.year}
                  </div>
                  <p className="text-cream/70 text-sm">{milestone.event}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Coffee Experience */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">
              The Mysuru Decoction
            </h2>
            <p className="text-cream/70 text-lg">
              The Art of Brewing Perfection, One Drop at a Time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'The Beans',
                text: 'We source single-estate Arabica and Robusta beans from Coorg and Chikmagalur, roasted fresh every 72 hours.',
                image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
              },
              {
                title: 'The Roast',
                text: 'Slow-roasted at 220°C for 18 minutes. The aroma is unmistakable. The flavor is irreplaceable.',
                image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
              },
              {
                title: 'The Pour',
                text: 'The traditional davara-tumbler pour creates the iconic froth that has defined South Indian mornings since 1923.',
                image: 'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&q=80',
              },
            ].map((panel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card hover className="h-full overflow-hidden">
                  <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg">
                    <img
                      src={panel.image}
                      alt={panel.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-gold mb-3">
                    {panel.title}
                  </h3>
                  <p className="text-cream/70">{panel.text}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Featured Menu Items */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">
              A Feast Worth Every Bite
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MENU_ITEMS.slice(0, 6).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full overflow-hidden">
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
                  <p className="text-cream/70 text-sm mb-4">{item.description}</p>
                  <div className="flex justify-between items-center">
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
          </div>
        </div>
      </section>

      {/* Section 5: Testimonials Carousel */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-4">
              What Our Guests Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-gold text-lg">⭐</span>
                    ))}
                  </div>
                  <p className="text-cream/80 flex-grow mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t border-gold/20 pt-4">
                    <p className="font-display font-bold text-gold">{testimonial.author}</p>
                    <p className="text-cream/60 text-sm">{testimonial.location}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Statistics */}
      <section className="py-20 bg-gradient-to-r from-coffee to-roast">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: '50+ Branches', value: 50, suffix: '+' },
              { label: '3M+ Coffees', value: 3, suffix: 'M+' },
              { label: '37 Years', value: 37 },
              { label: '98% Satisfaction', value: 98, suffix: '%' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-5xl md:text-6xl font-bold text-gold mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-cream text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: CTA */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
              Brew Your Own Legacy
            </h2>
            <p className="text-cream/70 text-lg mb-8 max-w-2xl mx-auto">
              Join 50+ franchise partners across India who are building profitable, purpose-driven businesses with Mysuru Cafe.
            </p>
            <Button variant="primary" size="lg">
              Explore Franchise Opportunity
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
