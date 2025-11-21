import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ArrowLeft, ArrowRight, ShoppingCart, Share2, Search, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { toast } from '@/components/ui/use-toast';
import ImageWithLoader from '@/components/ImageWithLoader';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMedium, setSelectedMedium] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const { addToCart } = useCart();

  const categories = ['All', 'Drawing', 'Painting', 'Printmaking', 'Photography & Photomanipulation', 'Mixed Media', 'Home Decor Arts'];
  const mediums = ['All', 'Charcoal', 'Oil', 'Acrylic', 'Watercolor', 'Digital', 'Mixed'];
  const years = ['All', '2024', '2023', '2022', '2021'];
  const statuses = ['All', 'Available', 'Sold', 'Commission'];

  const artworks = [
    { id: 1, title: 'Spiritual Journey I', category: 'Drawing', medium: 'Charcoal', year: '2024', status: 'Available', price: 450, type: 'Original Artwork' },
    { id: 2, title: 'Contemporary Vision', category: 'Painting', medium: 'Oil', year: '2024', status: 'Available', price: 650, type: 'Original Artwork' },
    { id: 3, title: 'African Essence', category: 'Mixed Media', medium: 'Mixed', year: '2023', status: 'Sold' },
    { id: 4, title: 'Mystical Realm', category: 'Printmaking', medium: 'Digital', year: '2024', status: 'Available', price: 85, type: 'Limited Edition Print' },
    { id: 5, title: 'Urban Spirituality', category: 'Photography & Photomanipulation', medium: 'Digital', year: '2023', status: 'Available', price: 300, type: 'Original Artwork' },
    { id: 6, title: 'Sacred Spaces', category: 'Home Decor Arts', medium: 'Acrylic', year: '2024', status: 'Commission' },
    { id: 7, title: 'Ancestral Voices', category: 'Drawing', medium: 'Charcoal', year: '2023', status: 'Sold' },
    { id: 8, title: 'Divine Light', category: 'Painting', medium: 'Watercolor', year: '2024', status: 'Available', price: 380, type: 'Original Artwork' },
  ];

  const filteredArtworks = artworks.filter(artwork => {
    return (
      (selectedCategory === 'All' || artwork.category === selectedCategory) &&
      (selectedMedium === 'All' || artwork.medium === selectedMedium) &&
      (selectedYear === 'All' || artwork.year === selectedYear) &&
      (selectedStatus === 'All' || artwork.status === selectedStatus) &&
      (artwork.title.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });
  
  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => {
    setLightboxIndex(null);
    setIsZoomed(false);
  };
  const nextImage = () => setLightboxIndex((prev) => (prev + 1) % filteredArtworks.length);
  const prevImage = () => setLightboxIndex((prev) => (prev - 1 + filteredArtworks.length) % filteredArtworks.length);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'Escape') closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);
  
  const handleAddToCart = (product) => {
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const handleShare = () => {
    toast({
      title: "🚧 Share Feature",
      description: "Social sharing is not yet implemented.",
    });
  };

  const currentArtwork = lightboxIndex !== null ? filteredArtworks[lightboxIndex] : null;

  return (
    <>
      <Helmet>
        <title>Portfolio - Pritchard Benson Chirume | Contemporary African Art Gallery</title>
        <meta name="description" content="Explore the portfolio of Pritchard Benson Chirume featuring drawings, paintings, printmaking, photography, mixed media, and home decor arts exploring spiritual themes." />
      </Helmet>

      <div className="bg-white min-h-screen">
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Portfolio</h1>
            <p className="text-xl text-green-400">A collection of spiritual explorations through visual art</p>
          </div>
        </section>

        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8 items-end">
              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <input
                    type="text"
                    placeholder="Search artworks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 transition-colors col-span-1 sm:col-span-2 lg:col-span-1"
                  />
                  <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 transition-colors">
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <select value={selectedMedium} onChange={(e) => setSelectedMedium(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 transition-colors">
                    {mediums.map(med => <option key={med} value={med}>{med}</option>)}
                  </select>
                  <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 transition-colors">
                    {years.map(year => <option key={year} value={year}>{year}</option>)}
                  </select>
              </div>
              <a href="#" download="Pritchard_Chirume_Portfolio.pdf" className="w-full">
                <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Portfolio PDF
                </Button>
              </a>
            </div>

            <p className="text-gray-600 mb-8">
              Showing {filteredArtworks.length} of {artworks.length} artworks
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  layoutId={`card-${artwork.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group cursor-pointer"
                  onClick={() => openLightbox(index)}
                >
                  <div className="relative aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
                    <ImageWithLoader src="https://images.unsplash.com/photo-1552123697-24010025d4b1" alt={`Pritchard Chirume - ${artwork.title}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg font-semibold">View Details</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-black mb-1">{artwork.title}</h3>
                  <p className="text-sm text-gray-600">{artwork.category} • {artwork.medium}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <AnimatePresence>
          {currentArtwork && (
            <motion.div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeLightbox}>
              <motion.div className="relative w-full h-full flex flex-col lg:flex-row items-center gap-8" layoutId={`card-${currentArtwork.id}`} onClick={(e) => e.stopPropagation()}>
                <div className="relative lg:w-2/3 w-full h-1/2 lg:h-full flex items-center justify-center">
                   <motion.div className={`w-full h-full flex items-center justify-center cursor-zoom-${isZoomed ? 'out' : 'in'}`} onClick={() => setIsZoomed(!isZoomed)}>
                      <ImageWithLoader src="https://images.unsplash.com/photo-1552123697-24010025d4b1" alt={currentArtwork.title} className={`max-w-full max-h-full object-contain transition-transform duration-300 ${isZoomed ? 'scale-150' : ''}`}/>
                   </motion.div>
                </div>
                <div className="lg:w-1/3 w-full bg-white/10 backdrop-blur-md text-white p-6 rounded-lg overflow-y-auto max-h-1/2 lg:max-h-[90vh]">
                  <h2 className="text-3xl font-bold mb-2">{currentArtwork.title}</h2>
                  <p className="text-lg text-green-400 mb-4">{currentArtwork.category}</p>
                  <p className="text-gray-300">Medium: {currentArtwork.medium} • Year: {currentArtwork.year}</p>
                  <div className="my-4 space-y-4">
                    {currentArtwork.status === 'Available' && currentArtwork.price && (
                      <>
                        <p className="text-3xl font-bold">${currentArtwork.price}</p>
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white" onClick={() => handleAddToCart(currentArtwork)}><ShoppingCart className="w-4 h-4 mr-2" />Add to Cart</Button>
                      </>
                    )}
                    {currentArtwork.status !== 'Available' && (
                       <p className={`mt-2 inline-block px-4 py-2 rounded-full text-sm font-semibold ${ currentArtwork.status === 'Sold' ? 'bg-red-600' : 'bg-blue-600'}`}>Status: {currentArtwork.status}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-6">
                     <Button variant="outline" className="text-white border-white/50 hover:bg-white/20" onClick={handleShare}><Share2 className="w-4 h-4 mr-2"/>Share</Button>
                     <Button variant="outline" className="text-white border-white/50 hover:bg-white/20" onClick={() => setIsZoomed(!isZoomed)}><ZoomIn className="w-4 h-4 mr-2"/>Zoom</Button>
                  </div>
                </div>
              </motion.div>
              <Button variant="ghost" size="icon" className="absolute top-4 right-4 text-white hover:text-green-400" onClick={closeLightbox}><X className="w-8 h-8" /></Button>
              <Button variant="ghost" size="icon" className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-green-400" onClick={prevImage}><ArrowLeft className="w-8 h-8" /></Button>
              <Button variant="ghost" size="icon" className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-green-400" onClick={nextImage}><ArrowRight className="w-8 h-8" /></Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Portfolio;