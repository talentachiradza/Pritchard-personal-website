import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Calendar } from 'lucide-react';

const Exhibitions = () => {
  const exhibitions = [
    { year: '2025', title: 'The World in Miniature', location: 'Harare, Zimbabwe' },
    { year: '2024', title: 'Zicca', location: 'Harare, Zimbabwe' },
    { year: '2024', title: 'AFRO FUTURISM', location: 'Harare, Zimbabwe' },
    { year: '2024', title: 'Graphic and Print', location: 'Harare, Zimbabwe' },
    { year: '2023', title: 'Visual Arts Awards', location: 'Harare, Zimbabwe' },
    { year: '2023', title: 'Green Shoots', location: 'Harare, Zimbabwe' },
    { year: '2023', title: 'Moto Republik', location: 'Harare, Zimbabwe' },
    { year: '2023', title: 'Morgan and CO Signs', location: 'Harare, Zimbabwe' },
    { year: '2021', title: 'Morgan and CO Masked', location: 'Harare, Zimbabwe' },
  ];

  const awards = [
    {
      year: '2021',
      title: 'Highly Commended - Drawing',
      event: 'Morgan and CO Masked',
      description: 'Recognition for exceptional drawing technique and artistic vision'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Exhibitions & Awards - Pritchard Benson Chirume</title>
        <meta name="description" content="View exhibitions and awards of Pritchard Benson Chirume, featuring shows at Zicca, Visual Arts Awards, AFRO FUTURISM, and recognition for outstanding artistic achievement." />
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
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Exhibitions & Awards</h1>
              <p className="text-xl text-green-400">A journey through artistic milestones</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-black">Exhibition Timeline</h2>
            <div className="max-w-4xl mx-auto">
              {exhibitions.map((exhibition, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative pl-8 pb-12 border-l-2 border-green-600 last:pb-0"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-green-600 rounded-full border-4 border-white"></div>
                  <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                    <div className="flex items-center space-x-2 text-green-600 mb-2">
                      <Calendar className="w-5 h-5" />
                      <span className="font-semibold">{exhibition.year}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-2">{exhibition.title}</h3>
                    <p className="text-gray-600">{exhibition.location}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-black">Awards & Recognition</h2>
            <div className="max-w-4xl mx-auto">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-green-600 mb-6"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 p-3 rounded-full">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {award.year}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-black mb-2">{award.title}</h3>
                      <p className="text-lg text-gray-700 mb-2">{award.event}</p>
                      <p className="text-gray-600">{award.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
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
              <h2 className="text-4xl font-bold mb-6 text-black">Exhibition Gallery</h2>
              <p className="text-lg text-gray-700 mb-12">
                Highlights from past exhibitions showcasing the evolution of spiritual exploration through visual art
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art exhibition"
                   src="https://images.unsplash.com/photo-1622720747377-3f9b73a493ed" />
                </div>
                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art exhibition"
                   src="https://images.unsplash.com/photo-1622720747377-3f9b73a493ed" />
                </div>
                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art exhibition"
                   src="https://images.unsplash.com/photo-1622720747377-3f9b73a493ed" />
                </div>
                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art exhibition"
                   src="https://images.unsplash.com/photo-1553412799-cab5e9c6c5c7" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Exhibitions;