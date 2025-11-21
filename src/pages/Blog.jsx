import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, User, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import ImageWithLoader from '@/components/ImageWithLoader';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const blogPosts = [
    {
      id: 1,
      title: 'Exploring Spirituality Through Art',
      excerpt: 'A deep dive into how visual art can serve as a bridge between the physical and spiritual realms...',
      date: '2024-03-15',
      category: 'Artist Thoughts'
    },
    {
      id: 2,
      title: 'Behind the Scenes: Creating "Spiritual Journey"',
      excerpt: 'An intimate look at the creative process behind one of my most significant works...',
      date: '2024-03-10',
      category: 'Behind the Scenes'
    },
    {
      id: 3,
      title: 'The Contemporary Art Scene in Zimbabwe',
      excerpt: 'Reflections on the evolving landscape of contemporary art in Zimbabwe and its global impact...',
      date: '2024-03-05',
      category: 'Commentary'
    },
    {
      id: 4,
      title: 'Exhibition Review: AFRO FUTURISM 2024',
      excerpt: 'My experience and insights from participating in the AFRO FUTURISM exhibition...',
      date: '2024-02-28',
      category: 'Exhibition Reviews'
    },
  ];

  const filteredPosts = blogPosts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleReadMore = () => {
    toast({
      title: "🚧 Blog Post",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    toast({
        title: "🚧 Search",
        description: "Search functionality is not yet implemented.",
    });
  }

  return (
    <>
      <Helmet>
        <title>Blog & Insights - Pritchard Benson Chirume</title>
        <meta name="description" content="Read insights, behind-the-scenes stories, and commentary on contemporary African art from Pritchard Benson Chirume." />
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
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Blog & Insights</h1>
              <p className="text-xl text-green-400">Thoughts, stories, and reflections on art and spirituality</p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-12 flex">
                    <input 
                        type="text"
                        placeholder="Search blog posts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:border-green-600 transition-colors"
                    />
                    <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white rounded-l-none px-6">
                        <Search className="w-5 h-5"/>
                    </Button>
                </form>
            </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <div className="aspect-video md:aspect-square bg-gray-200">
                         <ImageWithLoader
                            src="https://images.unsplash.com/photo-1556713300-38f9ab6dce30"
                            alt={`Pritchard Chirume, Zimbabwean visual artist, spiritual realm art, contemporary African art - ${post.title}`}
                            className="w-full h-full object-cover"
                         />
                      </div>
                    </div>
                    <div className="md:w-2/3 p-6 md:p-8">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {post.category}
                        </span>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-black mb-3">{post.title}</h2>
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-500 text-sm">
                          <User className="w-4 h-4 mr-1" />
                          Pritchard Benson Chirume
                        </div>
                        <Button
                          onClick={handleReadMore}
                          variant="outline"
                          className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                        >
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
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
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6 text-black">Stay Updated</h2>
              <p className="text-lg text-gray-700 mb-8">
                Subscribe to receive new blog posts, exhibition updates, and exclusive insights directly to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-600 transition-colors"
                  required
                />
                <Button
                  type="submit"
                  onClick={(e) => {
                    e.preventDefault();
                    toast({
                      title: "✅ Success!",
                      description: "Thank you for subscribing! (This is a placeholder)",
                    });
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-8"
                >
                  Subscribe
                </Button>
              </form>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;