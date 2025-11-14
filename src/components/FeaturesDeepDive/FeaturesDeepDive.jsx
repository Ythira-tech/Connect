import React, { useState } from 'react';

const FeaturesDeepDive = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 1,
      icon: '🤖',
      title: 'AI Farming Coach',
      shortDesc: 'Smart farming advice',
      fullDesc: 'Get personalized farming recommendations based on your location, soil type, and crops. Our AI analyzes weather patterns, market trends, and best practices to give you actionable insights.',
      benefits: [
        'Personalized planting schedules',
        'Pest & disease detection',
        'Yield optimization tips',
        'Cost reduction strategies'
      ],
      screenshot: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      stats: 'Farmers using AI Coach see 40% higher yields',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      icon: '🛒',
      title: 'Smart Marketplace',
      shortDesc: 'Sell your produce directly',
      fullDesc: 'Connect directly with buyers, restaurants, and exporters. No middlemen, better prices. Real-time pricing, secure payments, and logistics support.',
      benefits: [
        'Direct buyer connections',
        'Real-time price alerts',
        'Secure digital payments',
        'Logistics coordination'
      ],
      screenshot: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      stats: 'Average 35% higher prices than traditional markets',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 3,
      icon: '👥',
      title: 'Farming Community',
      shortDesc: 'Connect with fellow farmers',
      fullDesc: 'Join local farming communities, share experiences, ask questions, and learn from successful farmers. Group buying, knowledge sharing, and cooperative opportunities.',
      benefits: [
        'Local farming groups',
        'Expert Q&A sessions',
        'Resource sharing',
        'Cooperative farming'
      ],
      screenshot: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      stats: '500+ active communities nationwide',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 4,
      icon: '🌤️',
      title: 'Weather Intelligence',
      shortDesc: 'Real-time farming alerts',
      fullDesc: 'Hyperlocal weather forecasts, pest outbreak warnings, and optimal farming activity recommendations. Get alerts for rain, drought, and extreme conditions.',
      benefits: [
        '7-day weather forecasts',
        'Pest outbreak alerts',
        'Optimal planting times',
        'Disaster early warnings'
      ],
      screenshot: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      stats: 'Prevented 80% of weather-related crop losses',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      id: 5,
      icon: '📚',
      title: 'Learning Hub',
      shortDesc: 'Farming courses & resources',
      fullDesc: 'Access comprehensive farming courses, video tutorials, and expert guides. From basic techniques to advanced sustainable farming methods.',
      benefits: [
        'Video tutorials',
        'Expert courses',
        'Seasonal guides',
        'Certification programs'
      ],
      screenshot: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      stats: '15,000+ farmers trained in 2024',
      color: 'from-red-500 to-pink-500'
    },
    {
      id: 6,
      icon: '🤝',
      title: 'NGO Partnerships',
      shortDesc: 'Grants & support programs',
      fullDesc: 'Access grants, subsidies, and support programs from partner NGOs and government agencies. Simplified application process with higher approval rates.',
      benefits: [
        'Grant opportunities',
        'Subsidy programs',
        'Equipment financing',
        'Training programs'
      ],
      screenshot: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      stats: '₦500M+ in grants accessed by farmers',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section id="features" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-green-100 rounded-full opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-100 rounded-full opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 mb-6 bg-green-100 rounded-full border border-green-200">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">
              🚀 Powerful Features
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Everything You Need to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"> Succeed in Farming</span>
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            AgriSphere combines cutting-edge technology with practical farming knowledge 
            to give you the complete toolkit for modern agriculture.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Side - Feature Navigation */}
          <div className="lg:w-1/3">
            <div className="space-y-4">
              {features.map((feature, index) => (
                <button
                  key={feature.id}
                  onClick={() => setActiveFeature(index)}
                  className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                    activeFeature === index
                      ? 'bg-white shadow-2xl border-2 border-green-200 transform scale-105'
                      : 'bg-gray-50 hover:bg-white hover:shadow-lg border border-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      <span className="text-2xl text-white">{feature.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-1">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.shortDesc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Feature Details */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-3xl shadow-2xl border border-green-100 overflow-hidden">
              {/* Feature Header */}
              <div className={`bg-gradient-to-r ${features[activeFeature].color} p-8 text-white`}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <span className="text-3xl">{features[activeFeature].icon}</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold">{features[activeFeature].title}</h3>
                    <p className="text-white/90 text-lg">{features[activeFeature].shortDesc}</p>
                  </div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 inline-block">
                  <span className="font-semibold">📈 {features[activeFeature].stats}</span>
                </div>
              </div>

              {/* Feature Content */}
              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Text Content */}
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">How It Works</h4>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {features[activeFeature].fullDesc}
                    </p>

                    <h4 className="text-xl font-bold text-gray-800 mb-4">Key Benefits</h4>
                    <ul className="space-y-3">
                      {features[activeFeature].benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center text-gray-600">
                          <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-green-500 text-sm">✓</span>
                          </span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual Content */}
                  <div>
                    <div className="bg-gray-100 rounded-2xl p-4 border border-gray-200">
                      <img 
                        src={features[activeFeature].screenshot} 
                        alt={features[activeFeature].title}
                        className="w-full h-64 object-cover rounded-xl shadow-lg"
                      />
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-500">
                        Actual AgriSphere interface - Easy to use on any device
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature Stats */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-2xl border border-green-200">
                    <div className="text-2xl font-bold text-green-600">95%</div>
                    <div className="text-sm text-gray-600">Farmer Satisfaction</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-2xl border border-blue-200">
                    <div className="text-2xl font-bold text-blue-600">24/7</div>
                    <div className="text-sm text-gray-600">Available</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-2xl border border-orange-200">
                    <div className="text-2xl font-bold text-orange-600">Free</div>
                    <div className="text-sm text-gray-600">Forever</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-2xl border border-purple-200">
                    <div className="text-2xl font-bold text-purple-600">Easy</div>
                    <div className="text-sm text-gray-600">To Use</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Experience All These Features?</h3>
            <p className="text-green-100 mb-6 text-lg">
              Join thousands of successful farmers using AgriSphere to grow their business
            </p>
            <button className="px-8 py-4 bg-white text-green-600 font-semibold rounded-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Get Started Free Today 🚀
            </button>
            <p className="text-green-200 text-sm mt-4">
              No credit card required • Setup in 5 minutes • Access all features
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesDeepDive;