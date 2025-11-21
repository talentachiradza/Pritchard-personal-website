import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Portfolio from '@/pages/Portfolio';
import Exhibitions from '@/pages/Exhibitions';
import Services from '@/pages/Services';
import Shop from '@/pages/Shop';
import Blog from '@/pages/Blog';
import Press from '@/pages/Press';
import Contact from '@/pages/Contact';
import Testimonials from '@/pages/Testimonials';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/context/CartContext';
import { AnimatePresence } from 'framer-motion';
import PageTransition from '@/components/PageTransition';
import BackToTopButton from '@/components/BackToTopButton';
import Breadcrumbs from '@/components/Breadcrumbs';
import ErrorBoundary from '@/components/ErrorBoundary';
import Analytics from '@/components/Analytics';

const AppRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
        <Route path="/exhibitions" element={<PageTransition><Exhibitions /></PageTransition>} />
        <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
        <Route path="/shop" element={<PageTransition><Shop /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
        <Route path="/press" element={<PageTransition><Press /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/testimonials" element={<PageTransition><Testimonials /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

const MainLayout = () => {
    const location = useLocation();
    return (
        <>
            <Header />
            <main className="flex-grow">
               {location.pathname !== '/' && <Breadcrumbs />}
              <AppRoutes />
            </main>
            <Footer />
            <Toaster />
            <BackToTopButton />
        </>
    );
};

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <Router>
          <Analytics />
          <Helmet>
            <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
          </Helmet>
          <div className="min-h-screen flex flex-col">
            <MainLayout />
          </div>
        </Router>
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;