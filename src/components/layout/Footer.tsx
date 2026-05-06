import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2, Heart, Tv, Settings } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { icon: Share2, href: '#', label: 'Instagram' },
    { icon: Heart, href: '#', label: 'Like Us' },
    { icon: Tv, href: '#', label: 'YouTube' },
    { icon: Settings, href: '#', label: 'Follow' },
  ];

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'About', href: '/about' },
    { label: 'Locations', href: '/locations' },
    { label: 'Reserve', href: '/reserve' },
    { label: 'Franchise', href: '/franchise' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Refund Policy', href: '#' },
  ];

  return (
    <footer className="bg-coffee-dark border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                <span className="text-coffee-dark font-bold text-xl">MC</span>
              </div>
              <h3 className="font-display text-xl font-bold text-cream">Mysuru Cafe</h3>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed mb-4">
              Brewing Tradition Since 1987. Authentic South Indian hospitality, one cup at a time.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-coffee-dark transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-gold text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-cream/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-gold text-lg font-bold mb-4">Contact</h4>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <Phone className="text-gold flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-cream/70">+91 78424 24242</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="text-gold flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-cream/70">hello@mysurucafe.in</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="text-gold flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-cream/70">
                    Sayyaji Rao Road<br />
                    Mysuru 570001, Karnataka
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-gold text-lg font-bold mb-4">Stay Steeped</h4>
            <p className="text-cream/70 text-sm mb-4">
              Get our latest stories, recipes, and offers delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="text-sm"
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                fullWidth
                isLoading={false}
              >
                Subscribe
              </Button>
              {subscribed && (
                <p className="text-gold text-sm font-medium">✓ Thank you for subscribing!</p>
              )}
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gold/20 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/60 text-sm">
            © 2024 Mysuru Cafe. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-cream/60 hover:text-gold text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
