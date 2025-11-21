import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Eye, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { toast } from '@/components/ui/use-toast';
import ImageWithLoader from '@/components/ImageWithLoader';

const Shop = () => {
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedMedium, setSelectedMedium] = useState('All');
  const [selectedTheme, setSelectedTheme] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  
  const { addToCart } = useCart();

  const priceRanges = ['All', 'Under $100', '$100-$500', '$500-$1000', 'Over $1000'];
  const sizes = ['All', 'Small', 'Medium', 'Large', 'Extra Large'];
  const mediums = ['All', 'Original', 'Print', 'Digital'];
  const themes = ['All', 'Spiritual', 'Abstract', 'Portrait', 'Contemporary'];

  const products = [
    { id: 1, title: 'Spiritual Journey I', price: 450, size: 'Medium', medium: 'Original', theme: 'Spiritual', type: 'Original Artwork' },
    { id: 2, title: 'Spiritual Journey I - Print', price: 75, size: 'Medium', medium: 'Print', theme: 'Spiritual', type: 'Limited Edition Print' },
    { id: 3, title: 'Contemporary Vision', price: 650, size: 'Large', medium: 'Original', theme: 'Contemporary', type: 'Original Artwork' },
    { id: 4, title: 'African Essence', price: 550, size: 'Medium', medium: 'Original', theme: 'Abstract', type: 'Original Artwork' },
    { id: 5, title: 'Mystical Realm - Print', price: 85, size: 'Large', medium: 'Print', theme: 'Spiritual', type: 'Limited Edition Print' },
    { id: 6, title: 'Divine Light', price: 380, size: 'Small', medium: 'Original', theme: 'Spiritual', type: 'Original Artwork' },
  ];

  const filteredProducts = products.filter(product => {
    const priceMatch = selectedPrice === 'All' || 
      (selectedPrice === 'Under $100' && product.price < 100) ||
      (selectedPrice === '$100-$500' && product.price >= 100 && product.price <= 500) ||
      (selectedPrice === '$500-$1000' && product.price > 500 && product.price <= 1000) ||
      (selectedPrice === 'Over $1000' && product.price > 1000);
    return priceMatch && (selectedSize === 'All' || product.size === selectedSize) && (selectedMedium === 'All' || product.medium === selectedMedium) && (selectedTheme === 'All' || product.theme === selectedTheme);
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const handleAddToWishlist = () => {
     toast({
      title: "🚧 Wishlist",
      description: "Wishlist feature is not yet implemented.",
    });
  }

  return (
    <>
      <Helmet>
        <title>Shop - Pritchard Benson Chirume | Buy Original Art & Prints</title>
        <meta name="description" content="Shop original artworks and limited edition prints by Pritchard Benson Chirume. Contemporary African spiritual art available for purchase." />
      </Helmet>

      <div className="bg-white min-h-screen">
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Shop</h1>
            <p className="text-xl text-green-400">Original artworks and limited edition prints</p>
          </div>
        </section>

        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {['Price Range', 'Size', 'Medium', 'Theme'].map(filter => (
                <div key={filter}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{filter}</label>
                  <select
                    value={
                      filter === 'Price Range' ? selectedPrice : 
                      filter === 'Size' ? selectedSize : 
                      filter === 'Medium' ? selectedMedium : selectedTheme
                    }
                    onChange={(e) => {
                      if (filter === 'Price Range') setSelectedPrice(e.target.value);
                      if (filter === 'Size') setSelectedSize(e.target.value);
                      if (filter === 'Medium') setSelectedMedium(e.target.value);
                      if (filter === 'Theme') setSelectedTheme(e.target.value);
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600 transition-colors"
                  >
                    {(filter === 'Price Range' ? priceRanges : filter === 'Size' ? sizes : filter === 'Medium' ? mediums : themes).map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <p className="text-gray-600 mb-8">Showing {filteredProducts.length} of {products.length} items</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.05 }} className="bg-white rounded-lg shadow-lg overflow-hidden group">
                  <div className="relative aspect-square bg-gray-200 overflow-hidden">
                    <ImageWithLoader src="https://images.unsplash.com/photo-1556713300-38f9ab6dce30" alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                        <Button size="icon" className="bg-white/80 text-black hover:bg-white" onClick={() => setQuickViewProduct(product)}><Eye/></Button>
                        <Button size="icon" className="bg-white/80 text-black hover:bg-white" onClick={handleAddToWishlist}><Heart/></Button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-black mb-2">{product.title}</h3>
                    <p className="text-2xl font-bold text-green-600 mb-4">${product.price}</p>
                    <Button onClick={() => handleAddToCart(product)} className="w-full bg-green-600 hover:bg-green-700 text-white">
                      <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <AnimatePresence>
          {quickViewProduct && (
            <motion.div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQuickViewProduct(null)}>
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-white rounded-lg max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="relative aspect-square bg-gray-200">
                    <ImageWithLoader src="https://images.unsplash.com/photo-1556713300-38f9ab6dce30" alt={quickViewProduct.title} className="w-full h-full object-cover"/>
                </div>
                <div className="p-8 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-black mb-2">{quickViewProduct.title}</h2>
                    <p className="text-gray-500 mb-4">{quickViewProduct.type}</p>
                    <p className="text-4xl font-bold text-green-600 mb-6">${quickViewProduct.price}</p>
                    <p className="text-gray-700 mb-6">A beautiful piece exploring themes of {quickViewProduct.theme.toLowerCase()}. This {quickViewProduct.size.toLowerCase()} artwork is an {quickViewProduct.medium.toLowerCase()}.</p>
                    <div className="flex gap-4">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={() => handleAddToCart(quickViewProduct)}><ShoppingCart className="w-4 h-4 mr-2"/>Add to Cart</Button>
                        <Button variant="outline" className="border-gray-300" onClick={handleAddToWishlist}><Heart/></Button>
                    </div>
                </div>
                 <Button variant="ghost" size="icon" className="absolute top-4 right-4" onClick={() => setQuickViewProduct(null)}><X/></Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Shop;