import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-green-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">🌱</span>
                </div>
                <span className="text-xl font-bold">AgriSphere</span>
              </div>
              
              <p className="text-green-200 mb-6 leading-relaxed">
                Empowering African farmers with technology, community, and market access. 
                Join thousands of successful farmers growing their businesses with AgriSphere.
              </p>
              
              <div className="flex space-x-4">
                {[
                  { icon: '📘', name: 'Facebook', url: '#' },
                  { icon: '📷', name: 'Instagram', url: '#' },
                  { icon: '🐦', name: 'Twitter', url: '#' },
                  { icon: '💼', name: 'LinkedIn', url: '#' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                    title={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-green-300">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { name: 'About AgriSphere', url: '#about' },
                  { name: 'How It Works', url: '#how-it-works' },
                  { name: 'Success Stories', url: '#testimonials' },
                  { name: 'Features', url: '#features' },
                  { name: 'FAQ', url: '#faq' },
                  { name: 'Contact Support', url: '#' }
                ].map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.url}
                      className="text-green-200 hover:text-white transition-colors duration-300 hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-green-300">Our Features</h3>
              <ul className="space-y-3">
                {[
                  'AI Farming Coach',
                  'Smart Marketplace',
                  'Weather Alerts',
                  'Farming Community',
                  'Learning Resources',
                  'NGO Partnerships',
                  'Mobile App',
                  '24/7 Support'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center text-green-200">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-green-300">Stay Updated</h3>
              <p className="text-green-200 mb-4">
                Get farming tips, market updates, and platform news delivered to your inbox.
              </p>
              
              <div className="mb-6">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-4 py-3 bg-green-800 border border-green-700 rounded-xl text-white placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105">
                    Subscribe
                  </button>
                </div>
                <p className="text-green-400 text-xs mt-2">
                  No spam. Unsubscribe anytime.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-green-200">
                  <span className="w-5 h-5 mr-3">📞</span>
                  <span>+234 901 234 5678</span>
                </div>
                <div className="flex items-center text-green-200">
                  <span className="w-5 h-5 mr-3">📧</span>
                  <span>support@agrisphere.ng</span>
                </div>
                <div className="flex items-center text-green-200">
                  <span className="w-5 h-5 mr-3">📍</span>
                  <span>Lagos, Nigeria</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partners Section */}
        <div className="border-t border-green-800 py-8">
          <div className="container mx-auto px-6">
            <h3 className="text-center text-green-300 font-semibold mb-6">Trusted by Farmers & Partners Across Nigeria</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-80">
              {[
                { name: 'UNDP Nigeria', logo: '🌍' },
                { name: 'Federal Ministry of Agriculture', logo: '🏛️' },
                { name: 'World Bank', logo: '🏦' },
                { name: 'Central Bank of Nigeria', logo: '💰' },
                { name: 'AFAN', logo: '👨‍🌾' },
                { name: 'NIRSAL', logo: '🏢' }
              ].map((partner, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl mb-2">{partner.logo}</div>
                  <div className="text-green-300 text-sm">{partner.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-800 py-6">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-green-300 text-sm">
                © 2024 AgriSphere. Empowering African farmers.
              </div>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                {[
                  { name: 'Privacy Policy', url: '#' },
                  { name: 'Terms of Service', url: '#' },
                  { name: 'Cookie Policy', url: '#' },
                  { name: 'Data Protection', url: '#' }
                ].map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    className="text-green-300 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              
              <div className="text-green-300 text-sm flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                All systems operational
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;