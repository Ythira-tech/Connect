import React, { useState } from 'react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqCategories = [
    {
      title: "Getting Started",
      icon: "🚀",
      questions: [
        {
          question: "Is AgriSphere really free to use?",
          answer: "Yes! All core features including AI coaching, marketplace access, community, weather alerts, and basic learning resources are completely free forever. We're supported by partnerships and grants to keep AgriSphere accessible to all farmers."
        },
        {
          question: "How do I create an account?",
          answer: "Simply click 'Get Started' anywhere on our website. You'll need your name, phone number, location, and basic information about your farm. The entire process takes less than 5 minutes."
        },
        {
          question: "What information do I need to sign up?",
          answer: "We need your basic contact information, farm location, types of crops or livestock you manage, and your farming experience level. This helps us personalize your AgriSphere experience."
        },
        {
          question: "Is there a mobile app?",
          answer: "Yes! AgriSphere works as a Progressive Web App (PWA) that you can install on your phone. It works on both Android and iOS devices, and you can use it even with limited internet connectivity."
        }
      ]
    },
    {
      title: "Money & Payments",
      icon: "💰",
      questions: [
        {
          question: "How do I get paid for my products?",
          answer: "When you sell through AgriSphere Marketplace, buyers pay directly to your preferred method: bank transfer, mobile money, or cash on delivery. We never hold your money - payments go straight to you."
        },
        {
          question: "Are there any hidden fees?",
          answer: "No hidden fees. The platform is free for farmers. For successful marketplace transactions, there's a small 2% service fee (much lower than traditional middlemen who charge 15-30%)."
        },
        {
          question: "How do grants and NGO funding work?",
          answer: "We partner with NGOs and government agencies to bring funding opportunities directly to farmers. When you qualify for a program, funds are transferred directly to you for specific farming improvements."
        },
        {
          question: "Can I trust the buyers on the marketplace?",
          answer: "Yes! All buyers are verified businesses, restaurants, and exporters. We have a rating system and dispute resolution process to ensure safe transactions for everyone."
        }
      ]
    },
    {
      title: "Technology & Access",
      icon: "📱",
      questions: [
        {
          question: "What if I have limited internet access?",
          answer: "AgriSphere works with limited connectivity. Key features like weather alerts, AI advice, and your farming data are available offline. The app syncs when you have internet access."
        },
        {
          question: "Is the AI Coach difficult to use?",
          answer: "Not at all! Our AI Coach speaks simple, practical language. You can ask questions by typing or using voice commands. It's designed specifically for farmers of all education levels."
        },
        {
          question: "How accurate are the weather predictions?",
          answer: "We use data from multiple sources including NASA, NOAA, and local meteorological services. Our hyperlocal forecasts are 92% accurate for 3-day predictions and 85% accurate for 7-day forecasts."
        },
        {
          question: "Is my farming data safe and private?",
          answer: "Absolutely. Your data belongs to you. We use enterprise-grade security and never share your personal information without your permission. You can download or delete your data anytime."
        }
      ]
    },
    {
      title: "Farming Support",
      icon: "🌱",
      questions: [
        {
          question: "How does the AI Coach help with crop diseases?",
          answer: "You can upload photos of affected plants, and our AI will identify potential diseases or pests. It then provides treatment recommendations and connects you with experts if needed."
        },
        {
          question: "Can I get help with specific crops?",
          answer: "Yes! We support over 50 major crops in Nigeria including cassava, maize, rice, yam, vegetables, and fruits. Each crop has specialized advice in our AI Coach and Learning Hub."
        },
        {
          question: "How active is the farming community?",
          answer: "Very active! We have 500+ local farming groups with thousands of daily conversations. Farmers share tips, warn about local pests, organize group buying, and support each other."
        },
        {
          question: "What if I need help using the platform?",
          answer: "We have 24/7 support through WhatsApp, phone calls, and in-app chat. Our support team includes both tech experts and experienced farmers who understand your needs."
        }
      ]
    }
  ];

  return (
    <section id="faq" className="py-20 lg:py-32 bg-gradient-to-br from-white to-green-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-100 rounded-full translate-y-1/2 -translate-x-1/2 opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 mb-6 bg-green-100 rounded-full border border-green-200">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">
              ❓ Questions Answered
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Frequently Asked
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"> Questions</span>
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            Get answers to common questions about AgriSphere. 
            Can't find what you're looking for? Our support team is always ready to help.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-3xl shadow-lg border border-green-100 p-6 hover:shadow-xl transition-all duration-300">
              {/* Category Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <span className="text-xl text-white">{category.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{category.title}</h3>
              </div>

              {/* Questions */}
              <div className="space-y-4">
                {category.questions.map((item, questionIndex) => {
                  const fullIndex = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openItems[fullIndex];
                  
                  return (
                    <div key={questionIndex} className="border border-gray-200 rounded-2xl overflow-hidden hover:border-green-300 transition-colors duration-300">
                      <button
                        onClick={() => toggleItem(fullIndex)}
                        className="w-full text-left p-6 flex justify-between items-center hover:bg-green-50 transition-colors duration-300"
                      >
                        <span className="font-semibold text-gray-800 text-lg pr-4">{item.question}</span>
                        <span className={`transform transition-transform duration-300 text-green-500 ${isOpen ? 'rotate-180' : ''}`}>
                          ▼
                        </span>
                      </button>
                      
                      <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="p-6 pt-0">
                          <p className="text-gray-600 leading-relaxed bg-green-50 rounded-2xl p-4 border border-green-100">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Support CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
            <p className="text-green-100 mb-6 text-lg">
              Our farmer support team is available 24/7 to help you get the most out of AgriSphere
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-green-600 font-semibold rounded-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                📞 Call Support
              </button>
              <button className="px-8 py-4 bg-green-600 text-white font-semibold rounded-2xl hover:bg-green-700 transition-all duration-300 transform hover:scale-105 border-2 border-white">
                💬 WhatsApp Chat
              </button>
              <button className="px-8 py-4 bg-transparent text-white font-semibold rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 border-2 border-white">
                📧 Email Us
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>🕒 24/7 Support</div>
              <div>👨‍🌾 Farmer Experts</div>
              <div>⚡ Quick Response</div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-green-100">
            <div className="text-2xl font-bold text-green-600">2min</div>
            <div className="text-gray-600">Avg. Response Time</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-green-100">
            <div className="text-2xl font-bold text-green-600">98%</div>
            <div className="text-gray-600">Issues Resolved</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-green-100">
            <div className="text-2xl font-bold text-green-600">24/7</div>
            <div className="text-gray-600">Support Available</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-green-100">
            <div className="text-2xl font-bold text-green-600">5★</div>
            <div className="text-gray-600">Farmer Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;