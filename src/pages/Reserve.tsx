import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const reservationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Invalid phone number'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  partySize: z.string().min(1, 'Party size is required'),
  occasion: z.string().optional(),
  specialRequests: z.string().optional(),
});

type ReservationFormData = z.infer<typeof reservationSchema>;

const Reserve: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [bookingId] = useState(() => `MC${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = async (_data: ReservationFormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const timeSlots = Array.from({ length: 14 }, (_, i) => {
    const hour = 7 + i;
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const display = hour > 12 ? hour - 12 : hour;
    return `${display}:00 ${ampm}`;
  });

  return (
    <>
      <Helmet>
        <title>Reserve Your Table - Mysuru Cafe</title>
        <meta name="description" content="Book your table at Mysuru Cafe. Authentic South Indian hospitality awaits." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-coffee-dark to-coffee">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-bold text-cream mb-4"
          >
            Reserve Your Table
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Experience authentic Mysuru hospitality. Book your perfect moment with us.
          </motion.p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-coffee-dark">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="p-8">
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">✓</div>
                <h2 className="font-display text-3xl font-bold text-gold mb-2">Reservation Confirmed!</h2>
                <p className="text-cream/70 mb-4">Your booking ID: <span className="font-bold text-gold">{bookingId}</span></p>
                <p className="text-cream/70">We look forward to hosting you at Mysuru Cafe.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    {...register('name')}
                    error={errors.name?.message}
                  />
                  <Input
                    label="Email"
                    type="email"
                    {...register('email')}
                    error={errors.email?.message}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Phone Number"
                    {...register('phone')}
                    error={errors.phone?.message}
                    placeholder="10 digit mobile"
                  />
                  <div>
                    <label className="block text-sm font-medium text-cream mb-2">Party Size</label>
                    <select
                      {...register('partySize')}
                      className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream focus:outline-none focus:ring-2 focus:ring-gold"
                    >
                      {Array.from({ length: 20 }, (_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1} {i + 1 === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Date"
                    type="date"
                    {...register('date')}
                    error={errors.date?.message}
                  />
                  <div>
                    <label className="block text-sm font-medium text-cream mb-2">Time</label>
                    <select
                      {...register('time')}
                      className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream focus:outline-none focus:ring-2 focus:ring-gold"
                    >
                      <option value="">Select time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-cream mb-2">Occasion (Optional)</label>
                  <select
                    {...register('occasion')}
                    className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <option value="">Select occasion</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="business">Business Meeting</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-cream mb-2">Special Requests (Optional)</label>
                  <textarea
                    {...register('specialRequests')}
                    rows={4}
                    placeholder="Any dietary preferences or special requirements?"
                    className="w-full px-4 py-3 rounded-lg bg-coffee/50 border border-gold/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  isLoading={isSubmitting}
                >
                  Reserve Your Table
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </>
  );
};

export default Reserve;
