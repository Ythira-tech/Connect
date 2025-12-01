import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Grants = () => {
  const [activeTab, setActiveTab] = useState('available');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Grant categories
  const categories = [
    { id: 'all', name: 'All Grants', icon: '🎯' },
    { id: 'equipment', name: 'Farm Equipment', icon: '🚜' },
    { id: 'seeds', name: 'Seeds & Inputs', icon: '🌱' },
    { id: 'training', name: 'Training & Capacity', icon: '📚' },
    { id: 'infrastructure', name: 'Infrastructure', icon: '🏗️' },
    { id: 'women', name: 'Women in Farming', icon: '👩‍🌾' },
    { id: 'youth', name: 'Youth Programs', icon: '👨‍🌾' },
    { id: 'climate', name: 'Climate Smart', icon: '🌍' }
  ];

  // NGO partners in Kenya
  const ngoPartners = [
    {
      id: 1,
      name: 'USAID Kenya Agriculture',
      logo: '🇺🇸',
      focus: 'Smallholder Farmers',
      supported: 12500,
      rating: 4.8
    },
    {
      id: 2,
      name: 'World Food Programme',
      logo: '🌍',
      focus: 'Food Security',
      supported: 8900,
      rating: 4.7
    },
    {
      id: 3,
      name: 'AGRA Kenya',
      logo: '🌱',
      focus: 'Agricultural Growth',
      supported: 15600,
      rating: 4.9
    },
    {
      id: 4,
      name: 'FAO Kenya',
      logo: '🍎',
      focus: 'Sustainable Farming',
      supported: 10300,
      rating: 4.6
    },
    {
      id: 5,
      name: 'Kenya Climate Innovation',
      logo: '💡',
      focus: 'Climate Solutions',
      supported: 4200,
      rating: 4.5
    },
    {
      id: 6,
      name: 'Women in Farming Kenya',
      logo: '👩‍🌾',
      focus: 'Women Empowerment',
      supported: 6800,
      rating: 4.8
    }
  ];

  // Available grants
  const availableGrants = [
    {
      id: 1,
      title: 'Smallholder Irrigation Grant',
      provider: 'USAID Kenya Agriculture',
      category: 'infrastructure',
      amount: 'KES 50,000 - 500,000',
      deadline: '2024-12-15',
      applicants: 234,
      description: 'Support for small-scale irrigation systems to improve water management and increase crop yields.',
      eligibility: ['Smallholder farmers', '1+ acres of land', 'Water source available'],
      benefits: ['Drip irrigation kit', 'Training', 'Maintenance support'],
      status: 'open',
      featured: true
    },
    {
      id: 2,
      title: 'Climate-Smart Agriculture Fund',
      provider: 'Kenya Climate Innovation',
      category: 'climate',
      amount: 'KES 100,000 - 1,000,000',
      deadline: '2024-11-30',
      applicants: 189,
      description: 'Funding for farmers adopting climate-resilient farming practices and technologies.',
      eligibility: ['All farmers', 'Climate-vulnerable areas', 'Willing to adopt new practices'],
      benefits: ['Seeds', 'Training', 'Market linkages'],
      status: 'open',
      featured: true
    },
    {
      id: 3,
      title: 'Women in Agriculture Grant',
      provider: 'Women in Farming Kenya',
      category: 'women',
      amount: 'KES 25,000 - 250,000',
      deadline: '2024-10-20',
      applicants: 156,
      description: 'Empowering women farmers with resources and training to scale their agricultural enterprises.',
      eligibility: ['Women farmers', 'Registered business', '2+ years experience'],
      benefits: ['Inputs', 'Mentorship', 'Market access'],
      status: 'open',
      featured: false
    },
    {
      id: 4,
      title: 'Youth Agripreneurship Program',
      provider: 'AGRA Kenya',
      category: 'youth',
      amount: 'KES 75,000 - 750,000',
      deadline: '2024-11-10',
      applicants: 312,
      description: 'Supporting young farmers aged 18-35 to start and grow agricultural businesses.',
      eligibility: ['Age 18-35', 'Business plan', 'Kenyan citizen'],
      benefits: ['Startup capital', 'Business training', 'Networking'],
      status: 'open',
      featured: false
    },
    {
      id: 5,
      title: 'Quality Seeds Distribution',
      provider: 'World Food Programme',
      category: 'seeds',
      amount: 'In-kind support',
      deadline: '2024-09-30',
      applicants: 478,
      description: 'Free distribution of certified seeds to improve crop productivity and food security.',
      eligibility: ['Smallholder farmers', 'Food insecure areas', 'Willing to share knowledge'],
      benefits: ['Certified seeds', 'Training', 'Extension services'],
      status: 'open',
      featured: false
    },
    {
      id: 6,
      title: 'Modern Equipment Lease Program',
      provider: 'FAO Kenya',
      category: 'equipment',
      amount: 'Subsidized leasing',
      deadline: '2024-12-31',
      applicants: 123,
      description: 'Access to modern farming equipment at subsidized rates to improve efficiency.',
      eligibility: ['Farmer groups', 'Cooperatives', 'Minimum 5 members'],
      benefits: ['Equipment access', 'Training', 'Maintenance'],
      status: 'open',
      featured: false
    }
  ];

  // My applications
  const myApplications = [
    {
      id: 1,
      grantId: 1,
      title: 'Smallholder Irrigation Grant',
      appliedDate: '2024-08-15',
      status: 'under_review',
      statusText: 'Under Review',
      estimatedDecision: '2024-10-15',
      amount: 'KES 250,000'
    },
    {
      id: 2,
      grantId: 3,
      title: 'Women in Agriculture Grant',
      appliedDate: '2024-07-20',
      status: 'approved',
      statusText: 'Approved',
      estimatedDecision: '2024-09-20',
      amount: 'KES 150,000'
    },
    {
      id: 3,
      grantId: 4,
      title: 'Youth Agripreneurship Program',
      appliedDate: '2024-08-01',
      status: 'rejected',
      statusText: 'Not Selected',
      estimatedDecision: '2024-09-01',
      amount: 'KES 500,000'
    }
  ];

  // Filter grants based on category and search
  const filteredGrants = availableGrants.filter(grant => {
    const matchesCategory = selectedCategory === 'all' || grant.category === selectedCategory;
    const matchesSearch = grant.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grant.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grant.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700 border-green-300';
      case 'under_review': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'rejected': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const applyForGrant = (grantId) => {
    // In a real app, this would open an application form
    alert(`Application process for grant ${grantId} would open here!`);
  };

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
            { id: 'community', label: 'Community', icon: '👥', path: '/community' },
            { id: 'weather', label: 'Weather', icon: '🌤️', path: '/weather' },
            { id: 'learning', label: 'Learning', icon: '📚', path: '/learning' },
            { id: 'grants', label: 'NGO Grants', icon: '🤝', path: '/grants', active: true },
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
                <h1 className="text-2xl font-bold text-gray-800">NGO Grants & Support</h1>
                <p className="text-gray-600">Access funding and resources for your farming business</p>
              </div>

              {/* Application Stats */}
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="text-center">
                  <div className="font-bold text-green-600">{myApplications.length}</div>
                  <div>Applications</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-green-600">
                    {myApplications.filter(app => app.status === 'approved').length}
                  </div>
                  <div>Approved</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Grants Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">💰</div>
              <div className="text-2xl font-bold text-green-600">KES 25M+</div>
              <div className="text-gray-600">Total Grants</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">👥</div>
              <div className="text-2xl font-bold text-green-600">6</div>
              <div className="text-gray-600">NGO Partners</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">✅</div>
              <div className="text-2xl font-bold text-green-600">1,500+</div>
              <div className="text-gray-600">Farmers Supported</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-gray-600">Grant Categories</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sticky top-8">
                {/* Tabs */}
                <div className="flex space-x-2 mb-6">
                  <button
                    onClick={() => setActiveTab('available')}
                    className={`flex-1 py-2 px-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'available'
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    Available
                  </button>
                  <button
                    onClick={() => setActiveTab('my_applications')}
                    className={`flex-1 py-2 px-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === 'my_applications'
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-green-50'
                    }`}
                  >
                    My Applications
                  </button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Search Grants</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search grants..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <span className="absolute left-3 top-2.5 text-gray-500">🔍</span>
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center space-x-3 py-2 px-3 rounded-2xl transition-all duration-300 text-left ${
                          selectedCategory === category.id
                            ? 'bg-green-500 text-white shadow-lg'
                            : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                        }`}
                      >
                        <span className="text-xl">{category.icon}</span>
                        <span className="font-medium">{category.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* NGO Partners */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-3">Our NGO Partners</h4>
                  <div className="space-y-3">
                    {ngoPartners.slice(0, 4).map((partner) => (
                      <div key={partner.id} className="flex items-center space-x-3 p-3 rounded-2xl border border-gray-200">
                        <span className="text-2xl">{partner.logo}</span>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800 text-sm">{partner.name}</div>
                          <div className="text-gray-500 text-xs">{partner.focus}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {activeTab === 'available' ? (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Available Grants
                    <span className="text-green-600 text-lg ml-2">({filteredGrants.length})</span>
                  </h2>

                  {/* Grants List */}
                  <div className="space-y-6">
                    {filteredGrants.map((grant) => (
                      <div key={grant.id} className="bg-white rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 p-6">
                        {grant.featured && (
                          <div className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-sm font-semibold rounded-full mb-4">
                            ⭐ Featured Opportunity
                          </div>
                        )}
                        
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-800 text-xl mb-2">{grant.title}</h3>
                            <p className="text-gray-600 mb-4">{grant.description}</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                              <div>
                                <div className="text-sm text-gray-600 mb-1">Grant Amount</div>
                                <div className="font-semibold text-green-600">{grant.amount}</div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-600 mb-1">Application Deadline</div>
                                <div className="font-semibold text-gray-800">{new Date(grant.deadline).toLocaleDateString()}</div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-600 mb-1">Applicants</div>
                                <div className="font-semibold text-gray-800">{grant.applicants} farmers</div>
                              </div>
                            </div>

                            {/* Eligibility & Benefits */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                              <div>
                                <h4 className="font-semibold text-gray-800 mb-2">Eligibility</h4>
                                <ul className="space-y-1">
                                  {grant.eligibility.map((item, index) => (
                                    <li key={index} className="flex items-center text-sm text-gray-600">
                                      <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                                        <span className="text-green-500 text-xs">✓</span>
                                      </span>
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-800 mb-2">Benefits</h4>
                                <ul className="space-y-1">
                                  {grant.benefits.map((item, index) => (
                                    <li key={index} className="flex items-center text-sm text-gray-600">
                                      <span className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                                        <span className="text-blue-500 text-xs">★</span>
                                      </span>
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <span>Provided by:</span>
                            <span className="font-semibold">{grant.provider}</span>
                          </div>
                          <button
                            onClick={() => applyForGrant(grant.id)}
                            className="px-6 py-3 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">My Applications</h2>

                  {myApplications.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-12 text-center">
                      <div className="text-6xl mb-4">📝</div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">No Applications Yet</h3>
                      <p className="text-gray-600 mb-6">Start applying for grants to grow your farming business</p>
                      <button 
                        onClick={() => setActiveTab('available')}
                        className="px-6 py-3 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors"
                      >
                        Browse Available Grants
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {myApplications.map((application) => (
                        <div key={application.id} className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <h3 className="font-bold text-gray-800 text-lg mb-2">{application.title}</h3>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Applied Date</div>
                                  <div className="font-semibold text-gray-800">
                                    {new Date(application.appliedDate).toLocaleDateString()}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Amount Requested</div>
                                  <div className="font-semibold text-green-600">{application.amount}</div>
                                </div>
                                <div>
                                  <div className="text-sm text-gray-600 mb-1">Estimated Decision</div>
                                  <div className="font-semibold text-gray-800">
                                    {new Date(application.estimatedDecision).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center space-x-4">
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(application.status)}`}>
                                  {application.statusText}
                                </span>
                                {application.status === 'under_review' && (
                                  <span className="text-sm text-gray-600">
                                    Decision expected in {Math.ceil((new Date(application.estimatedDecision) - new Date()) / (1000 * 60 * 60 * 24))} days
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {application.status === 'approved' && (
                            <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
                              <h4 className="font-semibold text-green-800 mb-2">🎉 Congratulations!</h4>
                              <p className="text-green-700 text-sm">
                                Your application has been approved! You will receive the funds within 7-10 business days. 
                                Check your email for next steps and requirements.
                              </p>
                            </div>
                          )}

                          {application.status === 'rejected' && (
                            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
                              <h4 className="font-semibold text-blue-800 mb-2">💡 Next Steps</h4>
                              <p className="text-blue-700 text-sm">
                                While this application wasn't successful, we encourage you to apply for other grants. 
                                Consider reviewing our application tips and eligibility criteria for future opportunities.
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grants;