import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "🚧 Newsletter Subscription",
        description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      });
      setEmail('');
    }
  };

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/shop', label: 'Shop' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-500">Pritchard Benson Chirume</h3>
            <p className="text-gray-300 text-sm mb-4">
              Exploring the complexities of the spiritual realm through visual art
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/pritchard_arts_"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:pritchardchirume@gmail.com"
                className="text-gray-300 hover:text-green-500 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-500">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-green-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-500">Newsletter</h4>
            <p className="text-gray-300 text-sm mb-4">
              Subscribe to receive updates on new artworks and exhibitions
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-green-500 transition-colors"
                required
              />
              <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Pritchard Benson Chirume. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <button
              onClick={() => toast({
                title: "🚧 Privacy Policy",
                description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
              })}
              className="text-gray-400 hover:text-green-500 transition-colors text-sm"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => toast({
                title: "🚧 Terms of Service",
                description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
              })}
              className="text-gray-400 hover:text-green-500 transition-colors text-sm"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;