import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Careers: React.FC = () => {
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [showApplication, setShowApplication] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState('');

  const jobs = [
    {
      id: 'manager',
      title: 'Cafe Manager',
      locations: 'Bengaluru, Hyderabad, Chennai',
      type: 'Full-time',
      description: 'Lead a team of hospitality professionals and ensure exceptional customer experiences.',
    },
    {
      id: 'barista',
      title: 'Barista & Coffee Specialist',
      locations: 'Multiple Locations',
      type: 'Full-time',
      description: 'Master the art of brewing and serve our signature filter coffee with pride.',
    },
    {
      id: 'kitchen',
      title: 'Kitchen Associate',
      locations: 'Multiple Locations',
      type: 'Part-time / Full-time',
      description: 'Prepare authentic South Indian dishes with precision and care.',
    },
    {
      id: 'franchise',
      title: 'Franchise Business Development Executive',
      locations: 'Remote',
      type: 'Full-time',
      description: 'Identify and develop franchise partnerships across India.',
    },
    {
      id: 'marketing',
      title: 'Digital Marketing Lead',
      locations: 'Bengaluru HQ',
      type: 'Full-time',
      description: 'Drive our digital presence and build our community online.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Careers - Mysuru Cafe</title>
        <meta name="description" content="Join our team and grow with Mysuru Cafe. We're looking for passionate hospitality professionals." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Grow With Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Join a team that values warmth, craftsmanship, and hospitality excellence.
          </motion.p>
        </div>
      </section>

      {/* Jobs Listing */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-4">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <button
                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                    className="w-full text-left p-6 flex items-center justify-between hover:bg-coffee-light/50 transition-colors"
                  >
                    <div className="flex-grow">
                      <h3 className="font-display text-2xl font-bold text-cream mb-2">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-cream/70 text-sm">
                        <span>📍 {job.locations}</span>
                        <span>💼 {job.type}</span>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedJob === job.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown size={24} className="text-gold" />
                    </motion.div>
                  </button>

                  {expandedJob === job.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-gold/20 px-6 py-6 bg-coffee-light/20"
                    >
                      <p className="text-cream/80 mb-6">{job.description}</p>
                      <Button
                        variant="primary"
                        onClick={() => {
                          setSelectedPosition(job.title);
                          setShowApplication(true);
                        }}
                      >
                        Apply Now
                      </Button>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {showApplication && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setShowApplication(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-coffee-dark rounded-lg max-w-md w-full p-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-2xl font-bold text-cream">Apply Now</h3>
              <button onClick={() => setShowApplication(false)} className="text-cream/70 hover:text-cream">
                <X size={24} />
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Position</label>
                <input
                  type="text"
                  value={selectedPosition}
                  disabled
                  className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream/70 cursor-not-allowed"
                />
              </div>
              <Input label="Full Name" placeholder="Your name" />
              <Input label="Email" type="email" placeholder="your@email.com" />
              <Input label="Phone" placeholder="Your phone number" />
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Resume (PDF)</label>
                <input
                  type="file"
                  accept=".pdf"
                  className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream file:bg-gold file:text-coffee-dark file:border-0 file:px-3 file:py-1 file:rounded file:cursor-pointer"
                />
              </div>
              <textarea
                placeholder="Cover letter or additional information"
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <Button variant="primary" fullWidth size="lg">
                Submit Application
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Careers;
