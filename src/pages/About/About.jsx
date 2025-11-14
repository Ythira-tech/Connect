import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-gradient-to-br from-white to-green-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-100 rounded-full translate-x-1/3 translate-y-1/3 opacity-40"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side - Visual Content */}
          <div className="flex-1">
            <div className="relative">
              {/* Main Image Card */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-green-100 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://i.pinimg.com/1200x/8e/32/c1/8e32c1badcca5ba3fab4b44b2a9600fd.jpg"
                  alt="Farmers using AgriSphere"
                  className="w-full h-80 object-cover rounded-2xl shadow-lg"
                />
              </div>
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -right-6 bg-green-500 text-white p-6 rounded-2xl shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-300">
                <div className="text-3xl font-bold">5K+</div>
                <div className="text-sm opacity-90">Happy Farmers</div>
              </div>
              
              {/* Floating Feature Card */}
              <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-green-200">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🌾</span>
                  </div>
                  <div>
                    <div className="font-bold text-green-800">Since 2024</div>
                    <div className="text-sm text-gray-600">Serving Farmers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="flex-1">
            {/* Section Badge */}
            <div className="inline-block px-4 py-2 mb-6 bg-green-100 rounded-full border border-green-200">
              <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">
                🌿 Our Story
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Revolutionizing
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"> African Agriculture</span>
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              AgriSphere was born from a simple vision: to empower every African farmer with technology, 
              community, and opportunity. We believe that by connecting farmers to modern tools and markets, 
              we can transform agriculture across the continent.
            </p>

            {/* Your Feature Grid - Option A */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
              {[
                { icon: '🤖', name: 'AI Coach', desc: 'Smart farming advice' },
                { icon: '🛒', name: 'Marketplace', desc: 'Sell your produce' },
                { icon: '👥', name: 'Community', desc: 'Connect with farmers' },
                { icon: '🌤️', name: 'Weather', desc: 'Real-time alerts' },
                { icon: '📚', name: 'Learning', desc: 'Farming courses' },
                { icon: '🤝', name: 'NGO Partners', desc: 'Grants & support' }
              ].map((feature, index) => (
                <div key={index} className="text-center p-6 bg-green-50 rounded-2xl hover:bg-green-100 transition-all duration-300 border border-green-200 hover:shadow-lg transform hover:-translate-y-1">
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h3 className="font-bold text-green-800 mb-2">{feature.name}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 bg-white rounded-2xl p-6 shadow-lg border border-green-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">50+</div>
                <div className="text-sm text-gray-600">Communities</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₦2.1B+</div>
                <div className="text-sm text-gray-600">Transactions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">15+</div>
                <div className="text-sm text-gray-600">NGO Partners</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;