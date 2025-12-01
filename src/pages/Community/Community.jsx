import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Community = () => {
  const [activeTab, setActiveTab] = useState('discussions');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCrop, setSelectedCrop] = useState('all');

  // Kenyan regions
  const regions = [
    { id: 'all', name: 'All Kenya' },
    { id: 'nairobi', name: 'Nairobi' },
    { id: 'central', name: 'Central' },
    { id: 'riftvalley', name: 'Rift Valley' },
    { id: 'eastern', name: 'Eastern' },
    { id: 'western', name: 'Western' },
    { id: 'coast', name: 'Coast' },
    { id: 'nyanza', name: 'Nyanza' }
  ];

  // Common crops in Kenya
  const crops = [
    { id: 'all', name: 'All Crops', icon: '🌱' },
    { id: 'maize', name: 'Maize', icon: '🌽' },
    { id: 'tea', name: 'Tea', icon: '🍃' },
    { id: 'coffee', name: 'Coffee', icon: '☕' },
    { id: 'vegetables', name: 'Vegetables', icon: '🍅' },
    { id: 'dairy', name: 'Dairy', icon: '🐄' },
    { id: 'poultry', name: 'Poultry', icon: '🐔' },
    { id: 'horticulture', name: 'Horticulture', icon: '💐' }
  ];

  // Sample community discussions
  const discussions = [
    {
      id: 1,
      title: 'Best maize varieties for Central Kenya?',
      author: 'John Kamau',
      region: 'central',
      crop: 'maize',
      replies: 24,
      likes: 15,
      time: '2 hours ago',
      excerpt: 'Looking for high-yield maize varieties that do well in Central Kenya climate. Any recommendations?',
      trending: true
    },
    {
      id: 2,
      title: 'Dealing with coffee berry disease in Nyeri',
      author: 'Grace Wambui',
      region: 'central',
      crop: 'coffee',
      replies: 18,
      likes: 22,
      time: '5 hours ago',
      excerpt: 'My coffee plants are showing signs of CBD. What organic solutions have worked for you?',
      trending: true
    },
    {
      id: 3,
      title: 'Dairy farming tips for beginners',
      author: 'David Ochieng',
      region: 'nyanza',
      crop: 'dairy',
      replies: 32,
      likes: 45,
      time: '1 day ago',
      excerpt: 'Starting a small dairy farm in Kisumu. Looking for advice on breed selection and feeding.',
      trending: false
    },
    {
      id: 4,
      title: 'Tomato prices in Nairobi markets this week',
      author: 'Sarah Achieng',
      region: 'nairobi',
      crop: 'vegetables',
      replies: 12,
      likes: 8,
      time: '1 day ago',
      excerpt: 'Current tomato prices in Gikomba and other Nairobi markets. Sharing my findings...',
      trending: false
    },
    {
      id: 5,
      title: 'Flower farming for export - experiences?',
      author: 'Peter Mwangi',
      region: 'riftvalley',
      crop: 'horticulture',
      replies: 29,
      likes: 31,
      time: '2 days ago',
      excerpt: 'Considering starting flower farming for export. Would love to connect with experienced growers.',
      trending: true
    }
  ];

  // Farmer groups
  const groups = [
    {
      id: 1,
      name: 'Maize Farmers Kenya',
      members: 1250,
      region: 'all',
      crop: 'maize',
      icon: '🌽',
      description: 'Connect with maize farmers across Kenya'
    },
    {
      id: 2,
      name: 'Central Kenya Coffee Growers',
      members: 890,
      region: 'central',
      crop: 'coffee',
      icon: '☕',
      description: 'Coffee farming discussions for Central region'
    },
    {
      id: 3,
      name: 'Rift Valley Dairy Network',
      members: 756,
      region: 'riftvalley',
      crop: 'dairy',
      icon: '🐄',
      description: 'Dairy farmers in Rift Valley sharing insights'
    },
    {
      id: 4,
      name: 'Nairobi Urban Farmers',
      members: 432,
      region: 'nairobi',
      crop: 'vegetables',
      icon: '🏙️',
      description: 'Urban farming in and around Nairobi'
    }
  ];

  // Filter discussions based on region and crop
  const filteredDiscussions = discussions.filter(discussion => {
    const matchesRegion = selectedRegion === 'all' || discussion.region === selectedRegion;
    const matchesCrop = selectedCrop === 'all' || discussion.crop === selectedCrop;
    return matchesRegion && matchesCrop;
  });

  // Filter groups
  const filteredGroups = groups.filter(group => {
    const matchesRegion = selectedRegion === 'all' || group.region === selectedRegion;
    const matchesCrop = selectedCrop === 'all' || group.crop === selectedCrop;
    return matchesRegion && matchesCrop;
  });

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
            { id: 'ai-coach', label: 'AI Coach', icon: '🤖', path: '/ai-coach' },
            { id: 'community', label: 'Community', icon: '👥', path: '/community', active: true },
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
                <h1 className="text-2xl font-bold text-gray-800">Farmer Community</h1>
                <p className="text-gray-600">Connect with farmers across Kenya</p>
              </div>

              {/* New Post Button */}
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                ✏️ New Post
              </button>
            </div>
          </div>
        </header>

        {/* Community Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">👥</div>
              <div className="text-2xl font-bold text-green-600">5,247</div>
              <div className="text-gray-600">Active Farmers</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">💬</div>
              <div className="text-2xl font-bold text-green-600">12,893</div>
              <div className="text-gray-600">Discussions</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">🌍</div>
              <div className="text-2xl font-bold text-green-600">47</div>
              <div className="text-gray-600">Counties</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">🤝</div>
              <div className="text-2xl font-bold text-green-600">156</div>
              <div className="text-gray-600">Farmer Groups</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sticky top-8">
                {/* Tabs */}
                <div className="flex space-x-2 mb-6">
                  <button
                    onClick={() => setActiveTab('discussions')}
                    className={`flex-1 py-2 px-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'discussions'
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    Discussions
                  </button>
                  <button
                    onClick={() => setActiveTab('groups')}
                    className={`flex-1 py-2 px-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'groups'
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    Groups
                  </button>
                </div>

                {/* Region Filter */}
                <div className="mb-6">
                  <h3 className="font-bold text-gray-800 mb-3">Region</h3>
                  <div className="space-y-2">
                    {regions.map((region) => (
                      <button
                        key={region.id}
                        onClick={() => setSelectedRegion(region.id)}
                        className={`w-full text-left py-2 px-3 rounded-2xl transition-all duration-300 ${
                          selectedRegion === region.id
                            ? 'bg-green-500 text-white shadow-lg'
                            : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                        }`}
                      >
                        {region.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Crop Filter */}
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Crop/Farming Type</h3>
                  <div className="space-y-2">
                    {crops.map((crop) => (
                      <button
                        key={crop.id}
                        onClick={() => setSelectedCrop(crop.id)}
                        className={`w-full flex items-center space-x-3 py-2 px-3 rounded-2xl transition-all duration-300 ${
                          selectedCrop === crop.id
                            ? 'bg-green-500 text-white shadow-lg'
                            : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                        }`}
                      >
                        <span>{crop.icon}</span>
                        <span>{crop.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {activeTab === 'discussions' ? (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Community Discussions
                    <span className="text-green-600 text-lg ml-2">({filteredDiscussions.length})</span>
                  </h2>

                  {/* Discussions List */}
                  <div className="space-y-4">
                    {filteredDiscussions.map((discussion) => (
                      <div key={discussion.id} className="bg-white rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-bold text-gray-800 text-lg">{discussion.title}</h3>
                              {discussion.trending && (
                                <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full">
                                  🔥 Trending
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600 mb-4">{discussion.excerpt}</p>
                            
                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <div className="flex items-center space-x-4">
                                <span>👤 {discussion.author}</span>
                                <span>📍 {regions.find(r => r.id === discussion.region)?.name}</span>
                                <span>{crops.find(c => c.id === discussion.crop)?.icon} {crops.find(c => c.id === discussion.crop)?.name}</span>
                              </div>
                              <span>{discussion.time}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
                          <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                            <span>💬</span>
                            <span>{discussion.replies} replies</span>
                          </button>
                          <button className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors">
                            <span>❤️</span>
                            <span>{discussion.likes} likes</span>
                          </button>
                          <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                            <span>↗️</span>
                            <span>Share</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Farmer Groups
                    <span className="text-green-600 text-lg ml-2">({filteredGroups.length})</span>
                  </h2>

                  {/* Groups Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredGroups.map((group) => (
                      <div key={group.id} className="bg-white rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                            <span className="text-2xl text-white">{group.icon}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-800 text-lg">{group.name}</h3>
                            <p className="text-gray-600 text-sm">{group.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                          <div className="flex items-center space-x-4">
                            <span>📍 {regions.find(r => r.id === group.region)?.name}</span>
                            <span>{crops.find(c => c.id === group.crop)?.icon} {crops.find(c => c.id === group.crop)?.name}</span>
                          </div>
                          <span>👥 {group.members.toLocaleString()} members</span>
                        </div>

                        <button className="w-full py-3 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors">
                          Join Group
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;