import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Mysuru Cafe</title>
        <meta name="description" content="Get in touch with Mysuru Cafe. We'd love to hear from you." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            We'd love to hear from you. Reach out with any questions or feedback.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="font-display text-3xl font-bold text-cream mb-8">Contact Information</h2>

              {[
                {
                  icon: Phone,
                  label: 'Phone',
                  value: '+91 98450 00000',
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'hello@mysurucafe.in',
                },
                {
                  icon: MapPin,
                  label: 'Headquarters',
                  value: 'Sayyaji Rao Road, Mysuru 570001, Karnataka',
                },
                {
                  icon: Clock,
                  label: 'Hours',
                  value: 'Daily: 7:00 AM - 10:00 PM',
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="flex gap-4">
                      <Icon size={32} className="text-gold flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-gold mb-1">{item.label}</p>
                        <p className="text-cream/70">{item.value}</p>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <Card className="p-8">
                <h2 className="font-display text-3xl font-bold text-cream mb-8">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input
                    label="Full Name"
                    placeholder="Your name"
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="your@email.com"
                    required
                  />
                  <Input
                    label="Subject"
                    placeholder="How can we help?"
                    required
                  />
                  <div>
                    <label className="block text-sm font-medium text-cream mb-2">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Your message..."
                      required
                      className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                  </div>
                  <Button variant="primary" fullWidth size="lg">
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
