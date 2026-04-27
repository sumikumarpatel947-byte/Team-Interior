'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Phone, Mail, MapPin, Star, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const portfolioItems = [
    { category: 'Residential', title: 'Luxury Villa', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80' },
    { category: 'Commercial', title: 'Modern Office', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80' },
    { category: 'Hospitality', title: 'Boutique Hotel', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80' },
    { category: 'Residential', title: 'Penthouse Suite', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80' },
    { category: 'Office', title: 'Corporate HQ', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80' },
    { category: 'Residential', title: 'Contemporary Home', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80' },
  ];

  const services = [
    {
      title: 'Residential Interior',
      description: 'Complete home interior solutions from concept to execution',
      icon: '🏠'
    },
    {
      title: 'Commercial Interior',
      description: 'Professional office and commercial space design',
      icon: '�'
    },
    {
      title: '3D Elevation Design',
      description: 'High-quality 3D visualization and elevation designs',
      icon: '🎨'
    },
    {
      title: 'Floor Plan',
      description: 'Detailed floor plans and structural drawings',
      icon: '📐'
    },
    {
      title: 'Turnkey Solutions',
      description: 'Complete project management from start to finish',
      icon: '✨'
    },
    {
      title: 'Working Drawings',
      description: 'Technical drawings and construction documentation',
      icon: '📋'
    },
  ];

  const testimonials = [
    {
      name: 'Rajesh Malhotra',
      location: 'Indore',
      text: 'Absolutely transformed our home into a luxury paradise. The attention to detail was exceptional.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      location: 'Bhopal',
      text: 'Professional team, stunning designs, and on-time delivery. Highly recommend for anyone seeking premium interiors.',
      rating: 5
    },
    {
      name: 'Vikram Singh',
      location: 'Indore',
      text: 'They turned our office space into something extraordinary. The ROI on employee satisfaction has been incredible.',
      rating: 5
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Logo */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <img 
                src="/logo.jpg" 
                alt="Team Interior Logo" 
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-wide">
                Team Interior
              </span>
            </motion.div>
            
            {/* Center: Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              {['Home', 'Services', 'About Us', 'Portfolio', 'Contact Us'].map((item, index) => (
                <motion.a
                  key={item}
                  href={item === 'Home' ? '/' : `#${item.toLowerCase().replace(' ', '')}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (index * 0.08) }}
                  className="text-sm font-medium text-gray-700 hover:text-[#c9a96e] transition-all duration-300 relative group tracking-wide"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] transition-all duration-300 group-hover:w-full" />
                </motion.a>
              ))}
            </div>

            {/* Right: CTA Button */}
            <div className="hidden md:block">
              <motion.a
                href="#contact"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] text-white text-sm font-medium hover:from-[#d4bc8e] hover:to-[#c9a96e] transition-all duration-300 shadow-lg hover:shadow-xl rounded-full tracking-wide"
              >
                Consult Now
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="md:hidden text-gray-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <motion.div
                animate={mobileMenuOpen ? { rotate: 180 } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200 overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {['Home', 'Services', 'About Us', 'Portfolio', 'Contact Us'].map((item, index) => (
                  <motion.a
                    key={item}
                    href={item === 'Home' ? '/' : `#${item.toLowerCase().replace(' ', '')}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + (index * 0.05) }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-base font-medium text-gray-700 hover:text-[#c9a96e] transition-colors py-2"
                  >
                    {item}
                  </motion.a>
                ))}
                <motion.a
                  href="#contact"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-6 py-3 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] text-white text-base font-medium hover:from-[#d4bc8e] hover:to-[#c9a96e] transition-all shadow-lg rounded-full mt-4"
                >
                  Consult Now
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80)',
          }}
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        
        <div className="relative z-10 w-full px-6 lg:px-8 py-24">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-white"
            >
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              >
                <span className="bg-gradient-to-r from-white via-[#c9a96e] to-white bg-clip-text text-transparent">
                  Trusted Interior Designer
                </span>
                <br />
                <span className="text-white">in India</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl font-light mb-4 max-w-2xl text-gray-200 leading-relaxed"
              >
                With an experience of more than 20 years in providing all kinds of architectural and interior services.
              </motion.p>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-base md:text-lg mb-10 max-w-2xl text-gray-300 leading-relaxed"
              >
                Whether you are looking for a floor plan, elevation design, structure plan, working drawings, or other add-on services, we have got you covered.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] text-white text-base font-medium hover:from-[#d4bc8e] hover:to-[#c9a96e] transition-all shadow-lg hover:shadow-xl rounded-full"
                >
                  Consult Now
                  <ArrowRight size={18} />
                </motion.a>
                <motion.a
                  href="#portfolio"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-base font-medium hover:bg-white/20 transition-all border border-white/30 hover:border-[#c9a96e] rounded-full"
                >
                  View Portfolio
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right Form Card */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="w-full max-w-md"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100"
              >
                <motion.h3 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-2xl font-bold text-gray-900 mb-2"
                >
                  Get Free Quote
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-gray-600 mb-6 text-sm"
                >
                  Fill the form and we'll get back to you
                </motion.p>
                
                <form className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-200 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all rounded-lg bg-gray-50"
                      placeholder="Enter your name"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-gray-200 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all rounded-lg bg-gray-50"
                      placeholder="Enter your email"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 border border-gray-200 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all rounded-lg bg-gray-50"
                      placeholder="Enter your phone number"
                    />
                  </motion.div>

                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] text-white font-medium hover:from-[#d4bc8e] hover:to-[#c9a96e] transition-all shadow-lg hover:shadow-xl rounded-lg mt-6"
                  >
                    Get Free Quote
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-8 h-12 border-2 border-[#c9a96e] rounded-full flex justify-center"
          >
            <motion.div 
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-4 bg-[#c9a96e] rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="py-16 bg-[#f5f1eb] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { title: '20+', description: 'Years Experience', icon: '🏆' },
              { title: '500+', description: 'Projects Completed', icon: '🏠' },
              { title: '100%', description: 'Client Satisfaction', icon: '⭐' },
              { title: 'Pan India', description: 'Service Available', icon: '🌍' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-3xl font-bold text-[#c9a96e] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 font-medium">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              About Us
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] mx-auto mb-8"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Specialities:</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                'Turnkey interior solutions',
                'In-House Manufacturing Facilities',
                'Expert Team of Professionals',
                'High Quality Products',
                'Affordable Pricing',
                'Best Customer Support',
                'Reliable Service',
                'Customized Solutions',
                'Use of Advanced Technologies',
                'Timely Execution'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + (index * 0.05) }}
                  className="flex items-center gap-3 p-3 bg-[#f5f1eb] rounded-lg"
                >
                  <div className="w-2 h-2 bg-[#c9a96e] rounded-full flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Team Interior provide best interior designing service in Indore. We have 20 years of experience in interior designing. We do residential and commercial projects in Indore and other parts of country. We meet with our client at there location and start work with interior planning and designing according to client requirements. We also take turnkey project.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Just like the all-encompassing nature and collaborative use of the '&' symbol, we deal with everything from floors to walls and ceiling and everything else in between to project management and represent the perfect balance of empowering home & office design and impeccable service when it comes to the renovations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#f5f1eb]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Services
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] mx-auto mb-6"
            />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-700 max-w-2xl mx-auto"
            >
              Comprehensive architectural and interior design solutions
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              'Architectural Design',
              'Interior Design',
              'Civil Construction',
              'Commercial Interior Design',
              'Project Management Consultancy',
              'Industrial Project Consultancy',
              'Turnkey Interior Solutions',
              'Residential Interior Design',
              'Office Space Design',
              'Restaurant Design',
              'Hotel & Resorts Designing',
              'Farm House Design',
              'Home Theatre Designing',
              'Modular Kitchen Manufacturing',
              'Sofa Manufacturing',
              'Bedroom Sets Manufacturing',
              'Modular Office Furniture Manufacturing',
              'Hotel Furniture Manufacturing',
              'Resort Furniture Manufacturing',
              'Solid Wood Furniture Manufacturing'
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 cursor-pointer group"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.05) }}
                  className="w-12 h-12 bg-gradient-to-br from-[#c9a96e] to-[#d4bc8e] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                >
                  <span className="text-2xl">✓</span>
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#c9a96e] transition-colors">{service}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Full Width Image Break */}
      <section className="relative h-[70vh] overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
            alt="Interior Design"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/80 to-[#16213e]/80 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center text-white px-6"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Discover the Art of Interior Design
            </h2>
            <p className="text-xl font-light text-gray-300">
              With Team Interior
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Our Portfolio
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] mx-auto mb-6"
            />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-700 max-w-2xl mx-auto"
            >
              Check out some of our completed projects
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {portfolioItems.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden cursor-pointer rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <motion.img 
                  src={item.image}
                  alt={item.title}
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-80 object-cover"
                />
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/90 via-[#1a1a2e]/50 to-transparent flex items-end p-6"
                >
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm text-[#c9a96e] mb-2 font-medium">{item.category}</p>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Our Process
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] mx-auto mb-6"
            />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-300 max-w-2xl mx-auto"
            >
              A streamlined approach to bringing your vision to life
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              { step: '01', title: 'Consultation', description: 'Understanding your vision and requirements' },
              { step: '02', title: 'Design Planning', description: 'Creating detailed concepts and layouts' },
              { step: '03', title: 'Execution', description: 'Bringing designs to life with precision' },
              { step: '04', title: 'Final Delivery', description: 'Handing over your dream space' },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.05 }}
                className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-[#c9a96e] transition-all cursor-pointer"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="text-6xl font-bold text-[#c9a96e] mb-4"
                >
                  {item.step}
                </motion.div>
                <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Customer Reviews
            </h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-6" />
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-blue-600 text-blue-600" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-sm">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Ready to Start Your Project?
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] mx-auto mb-8"
            />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto"
            >
              Talk to our expert designers and get started on your dream space today
            </motion.p>
            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] text-white text-base font-medium hover:from-[#d4bc8e] hover:to-[#c9a96e] transition-all shadow-lg hover:shadow-xl"
            >
              Talk to a Designer
              <ArrowRight size={18} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 bg-black text-white relative overflow-hidden">
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 opacity-5"
        >
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#c9a96e] rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#c9a96e] rounded-full filter blur-3xl" />
        </motion.div>
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Elevate Your Environment
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto"
            >
              Introducing Team Interior Design Services
            </motion.p>
            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] text-white text-base font-medium hover:from-[#d4bc8e] hover:to-[#c9a96e] transition-all shadow-lg hover:shadow-xl"
            >
              Talk to a Designer
              <ArrowRight size={18} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#f5f1eb]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.h2 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              >
                Contact Us
              </motion.h2>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "4rem" }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-1 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] mb-8"
              />
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-700 mb-10"
              >
                Get in touch with us for your interior design requirements
              </motion.p>

              <div className="space-y-6">
                {[
                  { icon: Phone, label: 'Contact Number', value: '+91 98765 43210' },
                  { icon: Mail, label: 'Email Id', value: 'info@teaminterior.com' },
                  { icon: MapPin, label: 'Our Office', value: 'Indore, Madhya Pradesh, India' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (index * 0.1) }}
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 cursor-pointer"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-[#c9a96e] to-[#d4bc8e] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <item.icon className="text-white" size={22} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{item.label}</h4>
                      <p className="text-gray-600">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.a
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 mt-10 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl rounded-full"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.form 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Send Us a Message
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all rounded-lg"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 border border-gray-300 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all rounded-lg"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-gray-300 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all rounded-lg"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                    <select className="w-full px-4 py-3 border border-gray-300 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all rounded-lg">
                      <option>Select project type</option>
                      <option>Residential Interior</option>
                      <option>Commercial Interior</option>
                      <option>3D Elevation Design</option>
                      <option>Floor Plan</option>
                      <option>Turnkey Project</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20 outline-none transition-all resize-none rounded-lg"
                      placeholder="Tell us about your project"
                    />
                  </div>

                  <motion.button 
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] text-white font-medium hover:from-[#d4bc8e] hover:to-[#c9a96e] transition-all shadow-lg hover:shadow-xl rounded-lg"
                  >
                    Send Message
                  </motion.button>
                </div>
              </motion.form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black text-white border-t border-[#c9a96e]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#c9a96e] to-[#d4bc8e] bg-clip-text text-transparent">
                Team Interior
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Trusted Interior Designer in India with 20+ years of experience in providing architectural and interior services.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="font-semibold mb-4 text-[#c9a96e]">Quick Links</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {['Home', 'Services', 'About Us', 'Portfolio', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={item === 'Home' ? '/' : `#${item.toLowerCase().replace(' ', '')}`} className="hover:text-[#c9a96e] transition-colors flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#c9a96e] rounded-full opacity-0 group-hover:opacity-100" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="font-semibold mb-4 text-[#c9a96e]">Services</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {['Residential Interior', 'Commercial Interior', '3D Elevation Design', 'Floor Plan', 'Turnkey Solutions'].map((item) => (
                  <li key={item}>
                    <a href="#services" className="hover:text-[#c9a96e] transition-colors flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#c9a96e] rounded-full opacity-0 group-hover:opacity-100" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h4 className="font-semibold mb-4 text-[#c9a96e]">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone size={16} className="text-[#c9a96e]" />
                  +91 98765 43210
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} className="text-[#c9a96e]" />
                  info@teaminterior.com
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="text-[#c9a96e] mt-1" />
                  Indore, Madhya Pradesh, India
                </li>
              </ul>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div className="text-gray-400 text-sm">
              © 2024 Team Interior. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#c9a96e] transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-[#c9a96e] transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-[#c9a96e] transition-colors">Disclaimer</a>
            </div>
          </motion.div>
        </div>
      </footer>
    </main>
  );
}
