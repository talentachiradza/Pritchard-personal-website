import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredArtworks = [
    { id: 1, title: 'Spiritual Journey I', category: 'Mixed Media' },
    { id: 2, title: 'Contemporary Vision', category: 'Painting' },
    { id: 3, title: 'African Essence', category: 'Drawing' },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredArtworks.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredArtworks.length) % featuredArtworks.length);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Newsletter Subscription",
      description: "This feature isn't implemented yet",
    });
  };

  return (
    <>
      <Helmet>
        <title>Pritchard Benson Chirume - Zimbabwean Visual Artist | Contemporary African Art</title>
        <meta name="description" content="Pritchard Benson Chirume, Zimbabwean visual artist exploring the complexities of the spiritual realm through contemporary African art. View portfolio, commission custom artwork." />
      </Helmet>

      <div className="bg-white">
        <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img 
            className="absolute inset-0 w-full h-full object-cover" 
            alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art"
           src="https://images.unsplash.com/photo-1563538935790-6c8c1329a6b8" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-20 text-center px-4 max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Pritchard Benson Chirume</h1>
            <p className="text-xl md:text-2xl mb-8 text-green-400">
              Exploring the complexities of the spiritual realm through visual art
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/portfolio">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
                  View Portfolio
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg">
                  Commission Art
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-6 text-black">About the Artist</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Born in Highfield, Harare on April 24, 2000, Pritchard Benson Chirume is a contemporary Zimbabwean visual artist whose work delves into the spiritual realm. A graduate of the National Gallery School of Visual Arts and Design (2021-2024), Pritchard creates thought-provoking pieces that blend traditional African aesthetics with modern artistic expression.
              </p>
              <Link to="/about">
                <Button className="mt-6 bg-green-600 hover:bg-green-700 text-white">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Featured Artworks</h2>
            <div className="relative max-w-4xl mx-auto">
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art"
                 src="https://images.unsplash.com/photo-1552123697-24010025d4b1" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-2xl font-bold text-white">{featuredArtworks[currentSlide].title}</h3>
                  <p className="text-green-400">{featuredArtworks[currentSlide].category}</p>
                </div>
              </div>
              
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                aria-label="Previous artwork"
              >
                <ChevronLeft className="w-6 h-6 text-black" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                aria-label="Next artwork"
              >
                <ChevronRight className="w-6 h-6 text-black" />
              </button>

              <div className="flex justify-center mt-6 space-x-2">
                {featuredArtworks.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      currentSlide === index ? 'bg-green-600 w-8' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6 text-black">Stay Connected</h2>
              <p className="text-lg text-gray-700 mb-8">
                Follow my artistic journey and get updates on new works, exhibitions, and exclusive insights
              </p>
              
              <div className="flex justify-center space-x-6 mb-8">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                  <span>Pritchard Chirume's Gallery</span>
                </a>
                <a
                  href="https://instagram.com/pritchard_arts_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  <span>@pritchard_arts_</span>
                </a>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-600 transition-colors"
                  required
                />
                <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-8">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;