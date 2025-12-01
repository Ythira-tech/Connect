import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Marketplace = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [sortBy, setSortBy] = useState('latest');

  // Categories
  const categories = [
    { id: 'all', name: 'All Products', icon: '🛒' },
    { id: 'crops', name: 'Crops', icon: '🌽' },
    { id: 'vegetables', name: 'Vegetables', icon: '🍅' },
    { id: 'fruits', name: 'Fruits', icon: '🍎' },
    { id: 'livestock', name: 'Livestock', icon: '🐔' },
    { id: 'poultry', name: 'Poultry', icon: '🥚' },
    { id: 'fish', name: 'Fishery', icon: '🐟' },
    { id: 'equipment', name: 'Equipment', icon: '🚜' }
  ];

  // Sample products data
  const products = [
    {
      id: 1,
      name: 'Premium Maize',
      category: 'crops',
      price: 850,
      unit: 'kg',
      seller: 'Okoro Farms',
      location: 'Oyo State',
      rating: 4.8,
      reviews: 124,
      image: '🌽',
      description: 'Freshly harvested maize, perfect for consumption and processing',
      quantity: 500,
      delivery: 'Available',
      verified: true
    },
    {
      id: 2,
      name: 'Fresh Tomatoes',
      category: 'vegetables',
      price: 1200,
      unit: 'kg',
      seller: 'Green Valley Farms',
      location: 'Lagos State',
      rating: 4.6,
      reviews: 89,
      image: '🍅',
      description: 'Organic tomatoes from our greenhouse',
      quantity: 200,
      delivery: 'Available',
      verified: true
    },
    {
      id: 3,
      name: 'Local Chicken',
      category: 'poultry',
      price: 3500,
      unit: 'bird',
      seller: 'Poultry Masters',
      location: 'Ogun State',
      rating: 4.9,
      reviews: 67,
      image: '🐔',
      description: 'Free-range local chickens, healthy and well-fed',
      quantity: 50,
      delivery: 'Available',
      verified: true
    },
    {
      id: 4,
      name: 'Catfish Fingerlings',
      category: 'fish',
      price: 25,
      unit: 'piece',
      seller: 'Aqua Farms NG',
      location: 'Rivers State',
      rating: 4.7,
      reviews: 156,
      image: '🐟',
      description: 'Healthy catfish fingerlings for your pond',
      quantity: 1000,
      delivery: 'Available',
      verified: true
    },
    {
      id: 5,
      name: 'Yam Tubers',
      category: 'crops',
      price: 1800,
      unit: 'kg',
      seller: 'Yam Specialists',
      location: 'Benue State',
      rating: 4.5,
      reviews: 203,
      image: '🍠',
      description: 'Fresh yam tubers from the food basket state',
      quantity: 300,
      delivery: 'Available',
      verified: true
    },
    {
      id: 6,
      name: 'Plantain Bunch',
      category: 'fruits',
      price: 2500,
      unit: 'bunch',
      seller: 'Tropical Fruits',
      location: 'Delta State',
      rating: 4.4,
      reviews: 78,
      image: '🍌',
      description: 'Ripe plantain bunches, ready for market',
      quantity: 25,
      delivery: 'Available',
      verified: true
    }
  ];

  // Filter products based on search, category, and price
  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.seller.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    
    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return b.id - a.id; // latest first
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex">
      {/* Sidebar Navigation - Same as Dashboard */}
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
            { id: 'marketplace', label: 'Marketplace', icon: '🛒', path: '/marketplace', active: true },
            { id: 'ai-coach', label: 'AI Coach', icon: '🤖', path: '/ai-coach' },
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
                <h1 className="text-2xl font-bold text-gray-800">Marketplace</h1>
                <p className="text-gray-600">Buy and sell farm products directly</p>
              </div>

              {/* Sell Button */}
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                🛒 Sell Products
              </button>
            </div>
          </div>
        </header>

        {/* Marketplace Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Search and Filters */}
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Search */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Search Products</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products, sellers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <span className="absolute left-4 top-3 text-gray-500 text-lg">🔍</span>
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="latest">Latest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Product Name</option>
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="latest">Latest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Product Name</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Categories Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sticky top-8">
                <h3 className="font-bold text-gray-800 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-2xl transition-all duration-300 text-left ${
                        activeCategory === category.id
                          ? 'bg-green-500 text-white shadow-lg'
                          : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                      }`}
                    >
                      <span className="text-xl">{category.icon}</span>
                      <span className="font-medium">{category.name}</span>
                    </button>
                  ))}
                </div>

                {/* Price Filter */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="font-bold text-gray-800 mb-4">Price Range</h3>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>₦0</span>
                      <span>₦{priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {activeCategory === 'all' ? 'All Products' : categories.find(c => c.id === activeCategory)?.name}
                  <span className="text-green-600 text-lg ml-2">({sortedProducts.length} items)</span>
                </h2>
              </div>

              {sortedProducts.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-12 text-center">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortedProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      {/* Product Image */}
                      <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-100 rounded-t-2xl flex items-center justify-center">
                        <span className="text-6xl">{product.image}</span>
                      </div>

                      {/* Product Info */}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-bold text-gray-800 text-lg">{product.name}</h3>
                          {product.verified && (
                            <span className="text-green-500 text-sm" title="Verified Seller">✅</span>
                          )}
                        </div>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

                        {/* Price */}
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-2xl font-bold text-green-600">₦{product.price.toLocaleString()}</div>
                            <div className="text-gray-500 text-sm">per {product.unit}</div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center text-yellow-400 text-sm">
                              {'★'.repeat(Math.floor(product.rating))}
                              <span className="text-gray-400 ml-1">({product.reviews})</span>
                            </div>
                          </div>
                        </div>

                        {/* Seller Info */}
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                          <div>
                            <span className="font-semibold">{product.seller}</span>
                            <span className="mx-2">•</span>
                            <span>{product.location}</span>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            product.delivery === 'Available' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {product.delivery}
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex space-x-3">
                          <button className="flex-1 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors">
                            Buy Now
                          </button>
                          <button className="px-4 py-3 border border-green-500 text-green-600 rounded-xl hover:bg-green-50 transition-colors">
                            💬
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;