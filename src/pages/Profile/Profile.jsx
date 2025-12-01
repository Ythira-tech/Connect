import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [profilePicture, setProfilePicture] = useState(null);
  const fileInputRef = useRef(null);

  // Farmer profile data
  const [profile, setProfile] = useState({
    personal: {
      name: 'Chinedu Okoro',
      email: 'chinedu.okoro@agrisphere.ke',
      phone: '+254 712 345 678',
      location: 'Nairobi, Kenya',
      dateOfBirth: '1985-03-15',
      gender: 'Male',
      idNumber: '12345678'
    },
    farm: {
      farmName: 'Okoro Family Farms',
      farmSize: '5 acres',
      location: 'Kiambu County',
      mainCrops: ['Maize', 'Tomatoes', 'Kale'],
      livestock: ['Dairy Cattle', 'Poultry'],
      farmingExperience: '15 years',
      irrigation: 'Drip Irrigation',
      soilType: 'Volcanic Loam'
    },
    business: {
      annualRevenue: 'KES 1,200,000',
      mainMarkets: ['Nairobi', 'Local Markets'],
      certification: ['Organic', 'KEPHIS Certified'],
      employees: '3 full-time, 2 seasonal',
      equipment: ['Tractor', 'Greenhouse', 'Irrigation System']
    }
  });

  // Statistics
  const stats = [
    { label: 'Marketplace Sales', value: 'KES 450,000', change: '+15%', icon: '💰' },
    { label: 'Community Posts', value: '28', change: '+8', icon: '💬' },
    { label: 'Courses Completed', value: '5', change: '+2', icon: '📚' },
    { label: 'AI Coach Sessions', value: '45', change: '+12', icon: '🤖' }
  ];

  // Recent activity
  const recentActivity = [
    { action: 'Sold 100kg Tomatoes', time: '2 hours ago', type: 'sale' },
    { action: 'Completed Maize Farming Course', time: '1 day ago', type: 'learning' },
    { action: 'Received Irrigation Grant', time: '3 days ago', type: 'grant' },
    { action: 'Joined Dairy Farmers Group', time: '1 week ago', type: 'community' }
  ];

  const handleInputChange = (section, field, value) => {
    setProfile(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
    console.log('Profile saved:', profile);
    alert('Profile updated successfully!');
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'sale': return '💰';
      case 'learning': return '📚';
      case 'grant': return '🎯';
      case 'community': return '👥';
      default: return '📝';
    }
  };

  // Profile picture handlers
  const handleProfilePictureClick = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (JPEG, PNG, etc.)');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Please select an image smaller than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePicture(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfilePicture = () => {
    setProfilePicture(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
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
            { id: 'grants', label: 'NGO Grants', icon: '🤝', path: '/grants' },
            { id: 'profile', label: 'My Profile', icon: '👤', path: '/profile', active: true }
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
              {profilePicture ? (
                <img 
                  src={profilePicture} 
                  alt="Profile" 
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                profile.personal.name.charAt(0)
              )}
            </div>
            <div className="hidden lg:block">
              <div className="font-semibold text-green-800 text-sm">{profile.personal.name}</div>
              <div className="text-green-600 text-xs">{profile.farm.farmName}</div>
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
                <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
                <p className="text-gray-600">Manage your account and farm details</p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                {isEditing ? (
                  <>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors"
                    >
                      Save Changes
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Profile Content */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Profile Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sticky top-8">
                {/* Profile Picture Section */}
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <div 
                      className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer transition-all duration-300 ${
                        isEditing ? 'hover:ring-4 hover:ring-green-200' : ''
                      } ${
                        profilePicture 
                          ? 'ring-4 ring-green-200' 
                          : 'bg-gradient-to-r from-green-500 to-emerald-500'
                      }`}
                      onClick={handleProfilePictureClick}
                    >
                      {profilePicture ? (
                        <img 
                          src={profilePicture} 
                          alt="Profile" 
                          className="w-24 h-24 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-white text-2xl font-bold">
                          {profile.personal.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    
                    {/* Edit Icon Overlay */}
                    {isEditing && (
                      <div className="absolute bottom-2 right-2 bg-green-500 text-white p-2 rounded-full shadow-lg">
                        <span className="text-sm">📷</span>
                      </div>
                    )}
                  </div>

                  {/* Profile Picture Actions */}
                  {isEditing && (
                    <div className="space-y-2">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />
                      <button
                        onClick={handleProfilePictureClick}
                        className="w-full py-2 bg-blue-500 text-white text-sm font-semibold rounded-2xl hover:bg-blue-600 transition-colors"
                      >
                        📸 Change Photo
                      </button>
                      {profilePicture && (
                        <button
                          onClick={removeProfilePicture}
                          className="w-full py-2 bg-red-500 text-white text-sm font-semibold rounded-2xl hover:bg-red-600 transition-colors"
                        >
                          🗑️ Remove Photo
                        </button>
                      )}
                    </div>
                  )}

                  <h2 className="font-bold text-gray-800 text-lg mt-4">{profile.personal.name}</h2>
                  <p className="text-gray-600 text-sm">{profile.farm.farmName}</p>
                  <p className="text-green-600 text-sm mt-1">{profile.farm.location}</p>
                </div>

                {/* Navigation Tabs */}
                <nav className="space-y-2">
                  {[
                    { id: 'personal', label: 'Personal Info', icon: '👤' },
                    { id: 'farm', label: 'Farm Details', icon: '🌾' },
                    { id: 'business', label: 'Business Info', icon: '💼' },
                    { id: 'settings', label: 'Settings', icon: '⚙️' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-2xl transition-all duration-300 text-left ${
                        activeTab === tab.id
                          ? 'bg-green-500 text-white shadow-lg'
                          : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                      }`}
                    >
                      <span className="text-xl">{tab.icon}</span>
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </nav>

                {/* Quick Stats */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-4">Quick Stats</h4>
                  <div className="space-y-3">
                    {stats.map((stat, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span>{stat.icon}</span>
                          <span className="text-sm text-gray-600">{stat.label}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-gray-800 text-sm">{stat.value}</div>
                          <div className="text-green-500 text-xs">{stat.change}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Profile Content */}
            <div className="lg:col-span-3">
              {activeTab === 'personal' && (
                <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Personal Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.personal.name}
                          onChange={(e) => handleInputChange('personal', 'name', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.personal.name}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={profile.personal.email}
                          onChange={(e) => handleInputChange('personal', 'email', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.personal.email}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={profile.personal.phone}
                          onChange={(e) => handleInputChange('personal', 'phone', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.personal.phone}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.personal.location}
                          onChange={(e) => handleInputChange('personal', 'location', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.personal.location}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
                      {isEditing ? (
                        <input
                          type="date"
                          value={profile.personal.dateOfBirth}
                          onChange={(e) => handleInputChange('personal', 'dateOfBirth', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">
                          {new Date(profile.personal.dateOfBirth).toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                      {isEditing ? (
                        <select
                          value={profile.personal.gender}
                          onChange={(e) => handleInputChange('personal', 'gender', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.personal.gender}</div>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">💡 Profile Completion</h4>
                      <p className="text-blue-700 text-sm">
                        Complete your profile to get personalized farming advice and better match with grant opportunities.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'farm' && (
                <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Farm Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Farm Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.farm.farmName}
                          onChange={(e) => handleInputChange('farm', 'farmName', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.farm.farmName}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Farm Size</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.farm.farmSize}
                          onChange={(e) => handleInputChange('farm', 'farmSize', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.farm.farmSize}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Farm Location</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.farm.location}
                          onChange={(e) => handleInputChange('farm', 'location', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.farm.location}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Farming Experience</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.farm.farmingExperience}
                          onChange={(e) => handleInputChange('farm', 'farmingExperience', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.farm.farmingExperience}</div>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Main Crops</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.farm.mainCrops.join(', ')}
                          onChange={(e) => handleInputChange('farm', 'mainCrops', e.target.value.split(', '))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Maize, Tomatoes, Kale"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">
                          {profile.farm.mainCrops.join(', ')}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Livestock</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.farm.livestock.join(', ')}
                          onChange={(e) => handleInputChange('farm', 'livestock', e.target.value.split(', '))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Dairy Cattle, Poultry"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">
                          {profile.farm.livestock.join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'business' && (
                <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Business Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Annual Revenue</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.business.annualRevenue}
                          onChange={(e) => handleInputChange('business', 'annualRevenue', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.business.annualRevenue}</div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Employees</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.business.employees}
                          onChange={(e) => handleInputChange('business', 'employees', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">{profile.business.employees}</div>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Main Markets</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.business.mainMarkets.join(', ')}
                          onChange={(e) => handleInputChange('business', 'mainMarkets', e.target.value.split(', '))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Nairobi, Local Markets"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">
                          {profile.business.mainMarkets.join(', ')}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Certifications</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.business.certification.join(', ')}
                          onChange={(e) => handleInputChange('business', 'certification', e.target.value.split(', '))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Organic, KEPHIS Certified"
                        />
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 rounded-2xl text-gray-800">
                          {profile.business.certification.join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Account Settings</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-4">Notification Preferences</h4>
                      <div className="space-y-3">
                        {[
                          { label: 'Marketplace Updates', description: 'Get notified about new buyers and price changes', enabled: true },
                          { label: 'Weather Alerts', description: 'Receive farming-specific weather warnings', enabled: true },
                          { label: 'Learning Opportunities', description: 'New courses and training programs', enabled: false },
                          { label: 'Grant Deadlines', description: 'Reminders for upcoming grant applications', enabled: true }
                        ].map((pref, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
                            <div>
                              <div className="font-semibold text-gray-800">{pref.label}</div>
                              <div className="text-gray-600 text-sm">{pref.description}</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only peer" defaultChecked={pref.enabled} />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-800 mb-4">Security</h4>
                      <div className="space-y-3">
                        <button className="w-full text-left p-4 border border-gray-200 rounded-2xl hover:border-green-300 transition-colors">
                          <div className="font-semibold text-gray-800">Change Password</div>
                          <div className="text-gray-600 text-sm">Update your account password</div>
                        </button>
                        <button className="w-full text-left p-4 border border-gray-200 rounded-2xl hover:border-green-300 transition-colors">
                          <div className="font-semibold text-gray-800">Two-Factor Authentication</div>
                          <div className="text-gray-600 text-sm">Add extra security to your account</div>
                        </button>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-800 mb-4">Data & Privacy</h4>
                      <button className="w-full text-left p-4 border border-gray-200 rounded-2xl hover:border-green-300 transition-colors">
                        <div className="font-semibold text-gray-800">Download My Data</div>
                        <div className="text-gray-600 text-sm">Get a copy of your AgriSphere data</div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Recent Activity */}
              <div className="mt-8 bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-2xl hover:border-green-300 transition-colors">
                      <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                        <span className="text-xl">{getActivityIcon(activity.type)}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{activity.action}</div>
                        <div className="text-gray-500 text-sm">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;