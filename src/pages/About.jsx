import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Pritchard Benson Chirume - Zimbabwean Visual Artist</title>
        <meta name="description" content="Learn about Pritchard Benson Chirume, a contemporary Zimbabwean visual artist born in Highfield, Harare. Graduate of National Gallery School of Visual Arts and Design." />
      </Helmet>

      <div className="bg-white">
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-4">About the Artist</h1>
              <p className="text-xl text-green-400">Exploring the spiritual through visual expression</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art"
                   src="https://images.unsplash.com/photo-1634983799100-0ae378948aa2" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-4xl font-bold text-black">Pritchard Benson Chirume</h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Born on April 24, 2000, in Highfield, Harare, Zimbabwe, Pritchard Benson Chirume has emerged as a distinctive voice in contemporary African art. His journey into the visual arts began in the vibrant streets of Highfield, where the rich cultural tapestry of Zimbabwe first ignited his creative passion.
                  </p>
                  <p>
                    Pritchard pursued formal training at the prestigious National Gallery School of Visual Arts and Design from 2021 to 2024, where he honed his technical skills and developed his unique artistic vision. During this formative period, he explored various mediums including drawing, painting, printmaking, photography, photomanipulation, mixed media, and home decor arts.
                  </p>
                  <p>
                    His work is characterized by a deep exploration of the spiritual realm, blending traditional African aesthetics with contemporary artistic techniques. Through his art, Pritchard seeks to bridge the visible and invisible worlds, creating pieces that invite viewers to contemplate the complexities of spirituality, identity, and the human experience.
                  </p>
                  <p>
                    Based in Harare, Zimbabwe, Pritchard continues to create thought-provoking works that challenge perceptions and celebrate the richness of African artistic expression. His pieces have been featured in numerous exhibitions across Zimbabwe, earning recognition for their innovative approach and profound spiritual depth.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-bold text-center mb-12 text-black">Artist Statement</h2>
              <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border-l-4 border-green-600">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  "My art is a journey into the unseen—a visual exploration of the spiritual realm that exists beyond our physical perception. Through my work, I seek to capture the essence of the mystical, the sacred, and the transcendent aspects of human existence."
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  "Growing up in Zimbabwe, I was surrounded by rich spiritual traditions and cultural narratives that have profoundly shaped my artistic vision. Each piece I create is an attempt to translate these intangible experiences into visual form, inviting viewers to embark on their own spiritual contemplation."
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  "I believe that art has the power to connect us with deeper truths about ourselves and the world around us. My work challenges the boundaries between the material and the spiritual, the contemporary and the traditional, creating a dialogue that resonates across cultures and generations."
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Education & Training</h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-4">National Gallery School of Visual Arts and Design</h3>
                <p className="text-lg mb-2">Diploma in Visual Arts</p>
                <p className="text-green-100">2021 - 2024</p>
                <p className="mt-4 text-green-50">
                  Comprehensive training in multiple artistic disciplines including drawing, painting, printmaking, photography, and mixed media techniques.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;