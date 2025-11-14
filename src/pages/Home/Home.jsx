import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import About from '../About/About';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import Testimonials from '../../components/Testimonials/Testimonials';
import FeaturesDeepDive from '../../components/FeaturesDeepDive/FeaturesDeepDive';
import FAQ from '../../components/FAQ/FAQ';
import Footer from '../../components/Footer/Footer';

const Home = () => {
  return (
    <>
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image with Overlay - Now positioned to the right */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          backgroundPosition: '70% center' // Positions farmer to the right
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Gradient overlay that's stronger on the left for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
      </div>

      {/* Navbar */}
      <Navbar />
      
      <div className="relative z-10 pt-20 lg:pt-24">
        <div className="container mx-auto px-6 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between min-h-[85vh]">
            
            {/* Left Content - Text (Exactly as before but with better contrast) */}
            <div className="flex-1 text-center lg:text-left mb-16 lg:mb-0 lg:pr-12">
              <div className="inline-block px-4 py-2 mb-6 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                <span className="text-white font-semibold text-sm uppercase tracking-wide">
                  🌱 The Future of Farming is Here
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white">Grow Your</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-300">
                  Farming Business
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl leading-relaxed">
                Join <span className="font-semibold text-green-300">AgriSphere</span> - the all-in-one platform that connects farmers to markets, AI coaching, communities, and sustainable growth opportunities.
              </p>

              {/* Live Stats Counter */}
              <div className="max-w-2xl mb-8">
                <h3 className="text-lg font-semibold text-white mb-4 text-center lg:text-left">
                  Growing Together in Real-Time:
                </h3>
                <div className="grid grid-cols-3 gap-4 bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-white animate-pulse">5,247+</div>
                    <div className="text-xs lg:text-sm text-white/80 mt-1">Active Farmers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-white">₦2.1B+</div>
                    <div className="text-xs lg:text-sm text-white/80 mt-1">Products Sold</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-white">98%</div>
                    <div className="text-xs lg:text-sm text-white/80 mt-1">Success Rate</div>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 text-sm">
                <div className="text-center text-white/80 font-semibold">24/7 Support</div>
                <div className="text-center text-white/80 font-semibold">Free Forever</div>
                <div className="text-center text-white/80 font-semibold">Easy to Use</div>
              </div>
            </div>

            {/* Right Content - Now completely empty to showcase the background */}
            <div className="flex-1 relative">
              {/* This space is intentionally left blank to show the farmer background */}
              {/* The farmer portrait will naturally appear here */}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle floating elements */}
      <div className="absolute bottom-10 left-1/4 w-6 h-6 bg-green-300 rounded-full opacity-40 animate-float"></div>
      <div className="absolute top-40 right-1/3 w-8 h-8 bg-green-400 rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
    </div>

    <About />
    <HowItWorks />
    <Testimonials />
    <FeaturesDeepDive />
    <FAQ />
    <Footer />
    </>
  );
};

export default Home;