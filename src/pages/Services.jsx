import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Palette, Home, Briefcase, Sparkles, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      icon: <Palette className="w-12 h-12" />,
      title: 'Visual Art',
      description: 'Original artworks exploring spiritual themes through various mediums including drawing, painting, and printmaking.'
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: 'Home Decor',
      description: 'Custom art pieces designed to enhance your living spaces with spiritual and contemporary aesthetics.'
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: 'Commercial Art',
      description: 'Professional artwork for businesses, offices, and public spaces that reflect your brand identity.'
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Custom Commissions',
      description: 'Personalized artworks created specifically for you, bringing your vision to life through spiritual expression.'
    }
  ];

  const artStyles = [
    'Abstract',
    'Portrait',
    'Surrealist',
    'Contemporary',
    'Spiritual'
  ];

  const commissionProcess = [
    {
      step: 1,
      title: 'Initial Consultation',
      description: 'Share your vision, preferences, and requirements. We discuss themes, size, medium, and timeline.'
    },
    {
      step: 2,
      title: 'Concept Development',
      description: 'I create preliminary sketches and concepts based on our discussion for your review and feedback.'
    },
    {
      step: 3,
      title: 'Creation Process',
      description: 'Once approved, I begin creating your artwork with regular updates throughout the process.'
    },
    {
      step: 4,
      title: 'Delivery & Installation',
      description: 'Your completed artwork is carefully packaged and delivered, with installation assistance if needed.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Art Services - Pritchard Benson Chirume | Custom Commissions & Visual Art</title>
        <meta name="description" content="Commission custom artwork from Pritchard Benson Chirume. Offering visual art, home decor, commercial art, and personalized commissions in abstract, portrait, surrealist, and spiritual styles." />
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
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Art Services</h1>
              <p className="text-xl text-green-400">Bringing your artistic vision to life</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-black">Services Offered</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-6 rounded-lg hover:shadow-xl transition-shadow group"
                >
                  <div className="text-green-600 mb-4 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Art Styles</h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {artStyles.map((style, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-lg text-center hover:bg-green-600 hover:text-white transition-colors cursor-pointer group"
                  >
                    <p className="font-semibold text-lg">{style}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-black">Commission Process</h2>
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {commissionProcess.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-green-600">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                          {item.step}
                        </div>
                        <h3 className="text-xl font-bold text-black">{item.title}</h3>
                      </div>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Pricing Guide</h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <p className="text-lg text-gray-700 mb-6">
                  Pricing for custom commissions varies based on several factors:
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Size and dimensions of the artwork</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Medium and materials used</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Complexity and detail level</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Timeline and urgency</span>
                  </li>
                </ul>
                <div className="text-center">
                  <p className="text-gray-700 mb-6">
                    For a personalized quote tailored to your specific project, please get in touch.
                  </p>
                  <Link to="/contact">
                    <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
                      Request a Quote
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6 text-black">Ready to Commission Your Artwork?</h2>
              <p className="text-lg text-gray-700 mb-8">
                Let's collaborate to create a unique piece that reflects your vision and connects with the spiritual realm.
              </p>
              <Link to="/contact">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
                  Start Your Commission
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;