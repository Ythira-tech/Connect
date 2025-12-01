import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const location = useLocation();
  
  const [user] = useState({
    name: 'Chinedu Okoro',
    farm: 'Okoro Farms',
    location: 'Oyo State',
    memberSince: '2024'
  });

  // Navigation items
  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { id: 'marketplace', label: 'Marketplace', icon: '🛒', path: '/marketplace' },
    { id: 'ai-coach', label: 'AI Coach', icon: '🤖', path: '/ai-coach' },
    { id: 'community', label: 'Community', icon: '👥', path: '/community' },
    { id: 'weather', label: 'Weather', icon: '🌤️', path: '/weather' },
    { id: 'learning', label: 'Learning', icon: '📚', path: '/learning' },
    { id: 'grants', label: 'NGO Grants', icon: '🤝', path: '/grants' },
    { id: 'profile', label: 'My Profile', icon: '👤', path: '/profile' }
  ];

  const stats = [
    { label: 'Active Listings', value: '12', change: '+3', icon: '📦' },
    { label: 'Monthly Revenue', value: '₦245,000', change: '+15%', icon: '💰' },
    { label: 'Community Posts', value: '28', change: '+8', icon: '👥' },
    { label: 'AI Advice Used', value: '45', change: '+12', icon: '🤖' }
  ];

  const quickActions = [
    { title: 'Sell Products', icon: '🛒', description: 'List your farm products for sale', link: '/marketplace', color: 'from-green-500 to-emerald-500' },
    { title: 'Get AI Advice', icon: '🤖', description: 'Get farming recommendations', link: '/ai-coach', color: 'from-blue-500 to-cyan-500' },
    { title: 'Join Community', icon: '👥', description: 'Connect with other farmers', link: '/community', color: 'from-purple-500 to-pink-500' },
    { title: 'Check Weather', icon: '🌤️', description: 'View farming weather alerts', link: '/weather', color: 'from-orange-500 to-yellow-500' },
    { title: 'Learn Courses', icon: '📚', description: 'Access farming courses', link: '/learning', color: 'from-red-500 to-pink-500' },
    { title: 'NGO Grants', icon: '🤝', description: 'Apply for grants & support', link: '/grants', color: 'from-indigo-500 to-purple-500' }
  ];

  const recentActivities = [
    { action: 'Sold 50kg Maize', time: '2 hours ago', type: 'sale', amount: '₦45,000' },
    { action: 'Received AI Planting Advice', time: '5 hours ago', type: 'ai', amount: '' },
    { action: 'Joined Maize Farmers Group', time: '1 day ago', type: 'community', amount: '' },
    { action: 'Completed Soil Management Course', time: '2 days ago', type: 'learning', amount: '' }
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
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-2xl transition-all duration-300 group ${
                location.pathname === item.path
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
              {user.name.charAt(0)}
            </div>
            <div className="hidden lg:block">
              <div className="font-semibold text-green-800 text-sm">{user.name}</div>
              <div className="text-green-600 text-xs">{user.farm}</div>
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
                <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
                <p className="text-gray-600">Welcome to your farming command center</p>
              </div>

              {/* Top Right Actions */}
              <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-600 hover:text-green-600 transition-colors">
                  <span className="text-xl">🔔</span>
                </button>
                <button className="p-2 text-gray-600 hover:text-green-600 transition-colors">
                  <span className="text-xl">⚙️</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white mb-8 shadow-2xl">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
            <p className="text-green-100 text-lg">
              Ready to grow your farming business today? Here's what's happening on your farm.
            </p>
            <div className="flex items-center mt-4 text-green-200">
              <span className="mr-2">📍</span>
              {user.location} • Member since {user.memberSince}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                    <div className="text-gray-600 text-sm mt-1">{stat.label}</div>
                  </div>
                  <div className="text-3xl">{stat.icon}</div>
                </div>
                <div className="text-green-500 text-sm font-semibold mt-2">
                  {stat.change} this month
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.link}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-2xl text-white">{action.icon}</span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">{action.title}</h3>
                    <p className="text-gray-600 text-sm">{action.description}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Activity & Weather */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h2>
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-green-600">
                          {activity.type === 'sale' && '💰'}
                          {activity.type === 'ai' && '🤖'}
                          {activity.type === 'community' && '👥'}
                          {activity.type === 'learning' && '📚'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{activity.action}</div>
                        {activity.amount && (
                          <div className="text-green-600 font-bold text-sm">{activity.amount}</div>
                        )}
                        <div className="text-gray-500 text-sm">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-3 text-green-600 font-semibold rounded-xl hover:bg-green-50 transition-colors">
                  View All Activity →
                </button>
              </div>

              {/* Weather Widget */}
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white mt-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg">Weather Today</h3>
                  <span className="text-2xl">🌤️</span>
                </div>
                <div className="text-3xl font-bold mb-2">28°C</div>
                <div className="text-blue-100">Partly Cloudy • Good for planting</div>
                <div className="text-sm text-blue-200 mt-2">No rain expected in next 24h</div>
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="mt-8 bg-white rounded-2xl shadow-lg border border-green-100 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Market Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-2xl border border-green-200">
                <div className="text-2xl mb-2">🌽</div>
                <div className="font-semibold text-gray-800">Maize Price</div>
                <div className="text-green-600 font-bold">₦900/kg</div>
                <div className="text-green-500 text-sm">+5% this week</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-2xl border border-green-200">
                <div className="text-2xl mb-2">🍅</div>
                <div className="font-semibold text-gray-800">Tomato Price</div>
                <div className="text-green-600 font-bold">₦1,200/kg</div>
                <div className="text-green-500 text-sm">+8% this week</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-2xl border border-green-200">
                <div className="text-2xl mb-2">🐔</div>
                <div className="font-semibold text-gray-800">Poultry Price</div>
                <div className="text-green-600 font-bold">₦3,500/bird</div>
                <div className="text-green-500 text-sm">+3% this week</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;