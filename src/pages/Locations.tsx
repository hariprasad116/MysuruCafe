import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { BRANCHES } from '../constants/branches';

const Locations: React.FC = () => {
  const [searchCity, setSearchCity] = useState('');

  const filteredBranches = BRANCHES.filter(branch =>
    branch.city.toLowerCase().includes(searchCity.toLowerCase()) ||
    branch.state.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Locations - Mysuru Cafe</title>
        <meta name="description" content="Find your nearest Mysuru Cafe across 50+ locations in India." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Find Us Near You
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            50+ locations across Karnataka, Tamil Nadu, Kerala, Andhra Pradesh, Telangana, and beyond.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Search Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="md:col-span-1"
            >
              <Card>
                <h3 className="font-display text-2xl font-bold text-cream mb-6">Search Branches</h3>
                <Input
                  placeholder="Enter city or state"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="mb-6"
                />
                <div className="space-y-2">
                  {filteredBranches.map((branch, index) => (
                    <motion.div
                      key={branch.id}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-3 rounded-lg bg-coffee-light/50 hover:bg-gold/10 cursor-pointer transition-colors"
                    >
                      <p className="font-semibold text-gold text-sm">{branch.name}</p>
                      <p className="text-cream/60 text-xs">{branch.city}, {branch.state}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Branches List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="md:col-span-2 space-y-4"
            >
              {filteredBranches.map((branch) => (
                <Card key={branch.id} hover className="overflow-hidden">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-grow">
                      <h3 className="font-display text-2xl font-bold text-cream mb-3">
                        {branch.name}
                      </h3>
                      <div className="space-y-2 mb-4">
                        <div className="flex gap-3 text-cream/70">
                          <MapPin size={18} className="text-gold flex-shrink-0 mt-1" />
                          <p>{branch.address}</p>
                        </div>
                        <div className="flex gap-3 text-cream/70">
                          <Phone size={18} className="text-gold flex-shrink-0 mt-1" />
                          <p>{branch.phone}</p>
                        </div>
                        <div className="flex gap-3 text-cream/70">
                          <Clock size={18} className="text-gold flex-shrink-0 mt-1" />
                          <p>{branch.hours}</p>
                        </div>
                      </div>
                    </div>
                    <button className="px-6 py-3 bg-gold text-coffee-dark rounded-lg font-semibold hover:bg-gold-light transition-colors self-end">
                      Get Directions
                    </button>
                  </div>
                </Card>
              ))}

              {filteredBranches.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-cream/70 text-lg">No branches found matching your search.</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Locations;
