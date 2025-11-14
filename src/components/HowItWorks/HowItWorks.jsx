import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Create Your Farmer Profile',
      description: 'Sign up in 2 minutes and tell us about your farm, crops, and experience level.',
      icon: '👨‍🌾',
      features: ['Quick registration', 'Farm details setup', 'Personalized onboarding'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      number: '02',
      title: 'Connect & Access Resources',
      description: 'Join farming communities, access AI coaching, and explore learning materials.',
      icon: '🤝',
      features: ['AI Coach setup', 'Community access', 'Learning resources'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: '03',
      title: 'Start Growing & Earning',
      description: 'List your products, connect with buyers, and manage your farming business.',
      icon: '💰',
      features: ['Marketplace access', 'Sales dashboard', 'Growth tracking'],
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-green-100 rounded-full opacity-20"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-100 rounded-full opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 mb-6 bg-green-100 rounded-full border border-green-200">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">
              🚀 Get Started
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Start Your Farming Journey in
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"> 3 Simple Steps</span>
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            Join thousands of farmers who've transformed their businesses with AgriSphere. 
            It's easy, free, and takes less than 10 minutes to get started.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-green-200 via-blue-200 to-orange-200 transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Card */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xl">{step.number}</span>
                  </div>
                  
                  {/* Step Icon */}
                  <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                  
                  {/* Step Content */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center leading-tight">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 text-center leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Features List */}
                  <ul className="space-y-3">
                    {step.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                          <span className="text-green-500 text-xs">✓</span>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Mobile Connecting Arrow */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-6">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-white transform rotate-90">
                      ↓
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-3xl shadow-lg border border-green-100 p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Transform Your Farming Business?
            </h3>
            <p className="text-gray-600 mb-6">
              Join AgriSphere today and get access to all features completely free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-200">
                Start Free Today 🚀
              </button>
              <button className="px-8 py-4 border-2 border-green-500 text-green-600 font-semibold rounded-2xl hover:bg-green-50 transition-all duration-300">
                Watch Demo Video ▶
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              No credit card required • Setup in 5 minutes • Free forever
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;