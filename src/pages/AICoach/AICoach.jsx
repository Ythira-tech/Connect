import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AICoach = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AgriSphere AI Coach. I can help you with crop advice, pest control, weather insights, and farming best practices. What would you like to know today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTool, setActiveTool] = useState('chat');
  const messagesEndRef = useRef(null);

  // Sample AI responses based on keywords
  const getAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('maize') || lowerMessage.includes('corn')) {
      return "For maize farming in Nigeria, consider:\n\n🌱 **Planting Season**: March-July for early season, August-September for late season\n💧 **Water Needs**: 500-800mm per growing season\n🌾 **Fertilizer**: NPK 15:15:15 at planting, Urea at 6 weeks\n🐛 **Common Pests**: Stem borers, armyworms - use neem oil or approved pesticides\n💰 **Yield**: 2-3 tons per hectare with good practice";
    }
    
    if (lowerMessage.includes('tomato') || lowerMessage.includes('tomatoes')) {
      return "Tomato farming tips:\n\n🏞️ **Soil**: Well-drained loamy soil, pH 6.0-6.8\n🌡️ **Temperature**: 21-24°C ideal\n💦 **Irrigation**: Drip irrigation recommended, 2-3 times weekly\n🌿 **Fertilizer**: Organic manure + NPK 15:15:15\n🦠 **Diseases**: Watch for blight, use fungicide rotation\n🍅 **Harvest**: 70-90 days after planting";
    }
    
    if (lowerMessage.includes('pest') || lowerMessage.includes('insect')) {
      return "Common pest solutions:\n\n🐛 **Organic Control**:\n• Neem oil spray\n• Garlic-chili solution\n• Companion planting\n• Biological controls (ladybugs)\n\n🔬 **Chemical Control**:\n• Use approved pesticides only\n• Rotate chemicals to prevent resistance\n• Follow safety guidelines\n\n📸 You can also upload a photo of the affected plant for specific diagnosis!";
    }
    
    if (lowerMessage.includes('weather') || lowerMessage.includes('rain')) {
      return "Based on current weather patterns:\n\n🌤️ **Today**: Partly cloudy, 28°C, 60% humidity\n🌧️ **Rain Forecast**: No rain expected in next 3 days\n💨 **Wind**: Light breeze, 8km/h from NE\n🌱 **Farming Advice**: Good conditions for planting and field work. Ideal for applying fertilizers.";
    }
    
    if (lowerMessage.includes('soil') || lowerMessage.includes('fertilizer')) {
      return "Soil management advice:\n\n🧪 **Testing**: Get soil tested every 2 years\n🌿 **Organic Matter**: Add compost or manure to improve soil structure\n⚖️ **pH Balance**: Most crops prefer pH 6.0-7.0\n🌾 **Fertilizer Schedule**:\n• Base: NPK 15:15:15 at planting\n• Top dressing: Urea at 3-6 weeks\n• Micronutrients: Based on soil test results";
    }
    
    return "I understand you're asking about farming. For more specific advice, please tell me:\n\n• What crop you're growing\n• Any specific problems you're facing\n• Your location and soil type\n• Or upload a photo of your plants\n\nI'm here to help you succeed! 🌱";
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: getAIResponse(inputMessage),
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const quickQuestions = [
    "Best time to plant maize?",
    "How to control tomato blight?",
    "Soil preparation tips",
    "Weather advice for farming",
    "Organic pest control methods"
  ];

  const farmingTools = [
    {
      icon: '📸',
      title: 'Plant Doctor',
      description: 'Upload plant photos for disease diagnosis',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '🌱',
      title: 'Crop Planner',
      description: 'Get personalized planting schedules',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '💸',
      title: 'Profit Calculator',
      description: 'Calculate costs and expected revenue',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🌤️',
      title: 'Weather Advisor',
      description: 'Farming-specific weather insights',
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex">
      {/* Sidebar Navigation */}
      <div className="w-20 lg:w-64 bg-white shadow-lg border-r border-green-200 flex flex-col fixed h-full">
        {/* Logo */}
        <div className="p-4 border-b border-green-100">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">🌱</span>
            </div>
            <span className="text-xl font-bold text-green-800 hidden lg:block">AgriSphere</span>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/dashboard' },
            { id: 'marketplace', label: 'Marketplace', icon: '🛒', path: '/marketplace' },
            { id: 'ai-coach', label: 'AI Coach', icon: '🤖', path: '/ai-coach', active: true },
            { id: 'community', label: 'Community', icon: '👥', path: '/community' },
            { id: 'weather', label: 'Weather', icon: '🌤️', path: '/weather' },
            { id: 'learning', label: 'Learning', icon: '📚', path: '/learning' },
            { id: 'grants', label: 'NGO Grants', icon: '🤝', path: '/grants' },
            { id: 'profile', label: 'My Profile', icon: '👤', path: '/profile' }
          ].map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-2xl transition-all duration-300 group ${
                item.active
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium hidden lg:block">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* User Profile at Bottom */}
        <div className="p-4 border-t border-green-100">
          <div className="flex items-center space-x-3 p-3 rounded-2xl bg-green-50">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold">
              C
            </div>
            <div className="hidden lg:block">
              <div className="font-semibold text-green-800 text-sm">Chinedu Okoro</div>
              <div className="text-green-600 text-xs">Okoro Farms</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-20 lg:ml-64">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-green-200">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-between h-16">
              {/* Page Title */}
              <div>
                <h1 className="text-2xl font-bold text-gray-800">AI Farming Coach</h1>
                <p className="text-gray-600">Get intelligent farming advice 24/7</p>
              </div>

              {/* AI Status */}
              <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-2xl border border-green-200">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-700 font-semibold text-sm">AI Online</span>
              </div>
            </div>
          </div>
        </header>

        {/* AI Coach Content */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 overflow-hidden">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <span className="text-3xl">🤖</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">AgriSphere AI Coach</h2>
                      <p className="text-green-100">Powered by farming intelligence</p>
                    </div>
                  </div>
                </div>

                {/* Messages Container */}
                <div className="h-96 overflow-y-auto p-6 bg-gray-50">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex mb-6 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-3/4 rounded-3xl p-4 ${
                          message.sender === 'user'
                            ? 'bg-green-500 text-white rounded-br-none'
                            : 'bg-white border border-green-200 text-gray-800 rounded-bl-none shadow-sm'
                        }`}
                      >
                        <div className="whitespace-pre-line">{message.text}</div>
                        <div className={`text-xs mt-2 ${message.sender === 'user' ? 'text-green-100' : 'text-gray-500'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex justify-start mb-6">
                      <div className="bg-white border border-green-200 rounded-3xl rounded-bl-none p-4 shadow-sm">
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Questions */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInputMessage(question)}
                        className="px-4 py-2 bg-green-50 text-green-700 rounded-2xl text-sm hover:bg-green-100 transition-colors border border-green-200"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input Area */}
                <div className="p-6 border-t border-gray-200">
                  <form onSubmit={handleSendMessage} className="flex space-x-4">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="Ask about crops, pests, weather, or farming advice..."
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-6 py-3 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Tools Sidebar */}
            <div className="space-y-6">
              {/* AI Tools */}
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                <h3 className="font-bold text-gray-800 mb-4">AI Farming Tools</h3>
                <div className="space-y-4">
                  {farmingTools.map((tool, index) => (
                    <button
                      key={index}
                      className="w-full flex items-center space-x-4 p-4 rounded-2xl border border-gray-200 hover:border-green-300 hover:shadow-md transition-all duration-300 text-left group"
                    >
                      <div className={`w-12 h-12 bg-gradient-to-r ${tool.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-xl text-white">{tool.icon}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">{tool.title}</div>
                        <div className="text-gray-600 text-sm">{tool.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Farming Tips */}
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="font-bold text-lg mb-3">💡 Pro Tip</h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  For maize farming: Plant when soil temperature reaches 18°C. Use soil testing to determine exact fertilizer needs. Rotate crops annually to maintain soil health.
                </p>
              </div>

              {/* Stats */}
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                <h3 className="font-bold text-gray-800 mb-4">Your AI Usage</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Questions Asked</span>
                    <span className="font-bold text-green-600">45</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Problems Solved</span>
                    <span className="font-bold text-green-600">38</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Success Rate</span>
                    <span className="font-bold text-green-600">94%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICoach;