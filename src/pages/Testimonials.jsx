import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Art Collector',
      content: 'Pritchard\'s work is absolutely stunning. The spiritual depth and contemporary style create a unique visual experience that transforms any space.',
      rating: 5
    },
    {
      name: 'Michael Ndlovu',
      role: 'Gallery Owner',
      content: 'Working with Pritchard has been a pleasure. His professionalism and artistic vision are exceptional. The commissioned piece exceeded all expectations.',
      rating: 5
    },
    {
      name: 'Emma Williams',
      role: 'Interior Designer',
      content: 'I regularly recommend Pritchard to my clients. His ability to create custom pieces that perfectly complement interior spaces is remarkable.',
      rating: 5
    },
    {
      name: 'David Moyo',
      role: 'Corporate Client',
      content: 'The artwork Pritchard created for our office has become a conversation piece. It beautifully represents our company values while adding artistic elegance.',
      rating: 5
    },
    {
      name: 'Lisa Chen',
      role: 'Private Collector',
      content: 'Pritchard\'s exploration of spiritual themes through contemporary African art is truly unique. Each piece tells a profound story.',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <>
      <Helmet>
        <title>Testimonials - Pritchard Benson Chirume | Client Reviews</title>
        <meta name="description" content="Read testimonials and reviews from clients and collectors of Pritchard Benson Chirume's contemporary African spiritual art." />
      </Helmet>

      <div className="bg-white min-h-screen">
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Testimonials</h1>
              <p className="text-xl text-green-400">What clients say about my work</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-gray-50 p-8 md:p-12 rounded-lg shadow-xl"
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-gray-700 text-center mb-8 italic leading-relaxed">
                  "{testimonials[currentIndex].content}"
                </p>
                <div className="text-center">
                  <p className="text-lg font-bold text-black">{testimonials[currentIndex].name}</p>
                  <p className="text-green-600">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>

              <div className="flex justify-center items-center mt-8 space-x-4">
                <button
                  onClick={prevTestimonial}
                  className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        currentIndex === index ? 'bg-green-600 w-8' : 'bg-gray-300'
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Client Showcase</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art in client home"
                   src="https://images.unsplash.com/photo-1641582163453-58c17a5ffbd3" />
                </div>
                <p className="text-gray-700">Private Collection, Harare</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art in corporate setting"
                   src="https://images.unsplash.com/photo-1695326905207-a3f3f6f63dc4" />
                </div>
                <p className="text-gray-700">Corporate Office, Zimbabwe</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art in gallery"
                   src="https://images.unsplash.com/photo-1622720747377-3f9b73a493ed" />
                </div>
                <p className="text-gray-700">Gallery Installation</p>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Testimonials;