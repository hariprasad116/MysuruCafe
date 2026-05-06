import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Mysuru Cafe</title>
        <meta name="description" content="Learn about Mysuru Cafe's heritage, story, and commitment to authentic South Indian hospitality." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Three generations of tradition, brewing excellence since 1987.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="prose prose-invert max-w-none"
          >
            <Card className="mb-8">
              <h2 className="font-display text-3xl font-bold text-cream mb-6">
                Brewing Tradition Since 1987
              </h2>
              <p className="text-cream/70 mb-4 text-lg leading-relaxed">
                Mysuru Cafe was founded on the belief that a perfect cup of filter coffee is more than just a beverage—it's a meditation, a ritual, a memory. Founded by Shri. Venkatraman in 1987, our cafe represents three generations of South Indian hospitality expertise.
              </p>
              <p className="text-cream/70 mb-4 text-lg leading-relaxed">
                Every morning, our baristas follow the exact same method that Venkatraman's grandfather taught him in 1960. The filter decoction is brewed slowly, the milk is frothed with care, and each cup is poured with intention. This is not efficiency—this is reverence.
              </p>
            </Card>

            <Card className="mb-8">
              <h2 className="font-display text-3xl font-bold text-cream mb-6">
                Our Values
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Authenticity',
                    text: 'We never compromise on traditional recipes or methods. Quality over convenience, always.',
                  },
                  {
                    title: 'Community',
                    text: 'We\u0027re not just a cafe. We\u0027re where conversations happen, friendships begin, and life is celebrated.',
                  },
                  {
                    title: 'Sustainability',
                    text: 'We source ethically, compost responsibly, and support local farmers and communities.',
                  },
                ].map((value, index) => (
                  <div key={index} className="text-center">
                    <h3 className="font-display text-xl font-bold text-gold mb-3">{value.title}</h3>
                    <p className="text-cream/70">{value.text}</p>
                  </div>
                ))}
              </div>
            </Card>

            <div className="text-center mt-12">
              <Button variant="primary" size="lg">
                Visit Our Nearest Branch
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
