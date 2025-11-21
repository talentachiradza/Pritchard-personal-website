import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Download, FileText, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Press = () => {
  const pressReleases = [
    {
      title: 'Pritchard Chirume Featured in AFRO FUTURISM 2024',
      date: '2024-03-01',
      excerpt: 'Contemporary Zimbabwean artist showcases spiritual exploration through visual art...',
      file: 'press-release-afro-futurism-2024.pdf'
    },
    {
      title: 'Award Recognition at Morgan and CO Masked Exhibition',
      date: '2021-11-15',
      excerpt: 'Highly Commended for exceptional drawing technique and artistic vision...',
      file: 'press-release-morgan-co-2021.pdf'
    }
  ];

  const mediaCoverage = [
    {
      outlet: 'Zimbabwe Art Magazine',
      title: 'Rising Stars in Contemporary African Art',
      date: '2024-02-15',
      link: '#'
    },
    {
      outlet: 'Harare Arts Review',
      title: 'Exploring the Spiritual Realm: An Interview',
      date: '2023-12-10',
      link: '#'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Press & Media - Pritchard Benson Chirume</title>
        <meta name="description" content="Press releases, media coverage, and downloadable press kit for Pritchard Benson Chirume, contemporary Zimbabwean visual artist." />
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
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Press & Media</h1>
              <p className="text-xl text-green-400">Media resources and coverage</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Press Releases</h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {pressReleases.map((release, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-black mb-2">{release.title}</h3>
                      <p className="text-sm text-gray-500 mb-3">
                        {new Date(release.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <p className="text-gray-700">{release.excerpt}</p>
                    </div>
                    <a href="#" download={release.file}>
                      <Button
                        variant="outline"
                        className="ml-4 border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Media Coverage</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {mediaCoverage.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600 font-semibold mb-1">{item.outlet}</p>
                      <h3 className="text-lg font-bold text-black mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-500">
                        {new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" className="text-green-600 hover:text-green-700">
                          Read Article
                        </Button>
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-black">Press Kit</h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-8 rounded-lg text-center">
                  <FileText className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Biography & CV</h3>
                  <p className="text-green-100 mb-4 text-sm">Complete artist biography and curriculum vitae</p>
                   <a href="#" download="Pritchard_Chirume_CV.pdf">
                      <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                        <Download className="w-4 h-4 mr-2" /> Download
                      </Button>
                   </a>
                </div>

                <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-8 rounded-lg text-center">
                  <Image className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">High-Res Images</h3>
                  <p className="text-green-100 mb-4 text-sm">Professional photos and artwork images</p>
                  <a href="#" download="Pritchard_Chirume_Images.zip">
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                      <Download className="w-4 h-4 mr-2" /> Download
                    </Button>
                  </a>
                </div>

                <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-8 rounded-lg text-center">
                  <FileText className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Full Press Kit</h3>
                  <p className="text-green-100 mb-4 text-sm">Complete media package with all materials</p>
                   <a href="#" download="Pritchard_Chirume_Press_Kit.zip">
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                      <Download className="w-4 h-4 mr-2" /> Download
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6 text-black">Media Inquiries</h2>
              <p className="text-lg text-gray-700 mb-8">
                For press inquiries, interview requests, or additional information, please contact:
              </p>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <p className="text-xl font-semibold text-black mb-2">Pritchard Benson Chirume</p>
                <p className="text-gray-600 mb-1">Email: pritchardchirume@gmail.com</p>
                <p className="text-gray-600">Phone: +263 773 484 184</p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Press;