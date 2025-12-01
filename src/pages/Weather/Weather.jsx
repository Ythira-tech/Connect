import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Weather = () => {
  const [selectedRegion, setSelectedRegion] = useState('nairobi');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Kenyan regions with their agricultural significance
  const regions = [
    { 
      id: 'nairobi', 
      name: 'Nairobi & Central', 
      mainCrops: ['Vegetables', 'Dairy', 'Coffee'],
      altitude: 'Highland'
    },
    { 
      id: 'riftvalley', 
      name: 'Rift Valley', 
      mainCrops: ['Maize', 'Wheat', 'Dairy', 'Horticulture'],
      altitude: 'Highland'
    },
    { 
      id: 'western', 
      name: 'Western Kenya', 
      mainCrops: ['Sugarcane', 'Maize', 'Tea'],
      altitude: 'Medium'
    },
    { 
      id: 'nyanza', 
      name: 'Nyanza', 
      mainCrops: ['Fishing', 'Rice', 'Maize'],
      altitude: 'Lake Basin'
    },
    { 
      id: 'eastern', 
      name: 'Eastern', 
      mainCrops: ['Coffee', 'Macadamia', 'Livestock'],
      altitude: 'Medium-High'
    },
    { 
      id: 'coast', 
      name: 'Coast', 
      mainCrops: ['Coconuts', 'Cashews', 'Fruits'],
      altitude: 'Lowland'
    }
  ];

  // Mock weather data for Kenyan regions
  const mockWeatherData = {
    nairobi: {
      current: {
        temperature: 22,
        condition: 'Partly Cloudy',
        humidity: 65,
        wind: 12,
        rainfall: 0,
        feelsLike: 23,
        icon: '🌤️'
      },
      forecast: [
        { day: 'Today', high: 24, low: 16, condition: 'Partly Cloudy', icon: '🌤️', rainChance: 10 },
        { day: 'Tomorrow', high: 25, low: 17, condition: 'Sunny', icon: '☀️', rainChance: 5 },
        { day: 'Wed', high: 23, low: 16, condition: 'Light Rain', icon: '🌦️', rainChance: 60 },
        { day: 'Thu', high: 22, low: 15, condition: 'Cloudy', icon: '☁️', rainChance: 30 },
        { day: 'Fri', high: 24, low: 16, condition: 'Partly Cloudy', icon: '🌤️', rainChance: 20 }
      ],
      farmingAlerts: [
        { type: 'info', message: 'Good conditions for planting leafy vegetables' },
        { type: 'warning', message: 'Monitor for aphids in cabbage crops' }
      ],
      soilMoisture: 'Optimal',
      plantingAdvice: 'Ideal conditions for short-season crops'
    },
    riftvalley: {
      current: {
        temperature: 26,
        condition: 'Sunny',
        humidity: 55,
        wind: 8,
        rainfall: 0,
        feelsLike: 27,
        icon: '☀️'
      },
      forecast: [
        { day: 'Today', high: 28, low: 14, condition: 'Sunny', icon: '☀️', rainChance: 0 },
        { day: 'Tomorrow', high: 27, low: 15, condition: 'Sunny', icon: '☀️', rainChance: 5 },
        { day: 'Wed', high: 26, low: 14, condition: 'Partly Cloudy', icon: '🌤️', rainChance: 10 },
        { day: 'Thu', high: 25, low: 13, condition: 'Clear', icon: '☀️', rainChance: 0 },
        { day: 'Fri', high: 27, low: 14, condition: 'Sunny', icon: '☀️', rainChance: 5 }
      ],
      farmingAlerts: [
        { type: 'warning', message: 'Low soil moisture - consider irrigation for maize' },
        { type: 'info', message: 'Excellent conditions for wheat cultivation' }
      ],
      soilMoisture: 'Low',
      plantingAdvice: 'Irrigation recommended for optimal growth'
    },
    western: {
      current: {
        temperature: 28,
        condition: 'Light Rain',
        humidity: 75,
        wind: 6,
        rainfall: 5,
        feelsLike: 30,
        icon: '🌦️'
      },
      forecast: [
        { day: 'Today', high: 29, low: 18, condition: 'Light Rain', icon: '🌦️', rainChance: 70 },
        { day: 'Tomorrow', high: 28, low: 17, condition: 'Cloudy', icon: '☁️', rainChance: 40 },
        { day: 'Wed', high: 27, low: 17, condition: 'Thunderstorms', icon: '⛈️', rainChance: 80 },
        { day: 'Thu', high: 26, low: 16, condition: 'Rain', icon: '🌧️', rainChance: 90 },
        { day: 'Fri', high: 27, low: 17, condition: 'Cloudy', icon: '☁️', rainChance: 30 }
      ],
      farmingAlerts: [
        { type: 'warning', message: 'Heavy rain expected - delay sugarcane harvesting' },
        { type: 'info', message: 'Good moisture for tea plantations' }
      ],
      soilMoisture: 'High',
      plantingAdvice: 'Delay field work until rain subsides'
    }
  };

  // Simulate API call
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setWeatherData(mockWeatherData[selectedRegion]);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [selectedRegion]);

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'danger': return 'bg-red-100 border-red-300 text-red-800';
      default: return 'bg-blue-100 border-blue-300 text-blue-800';
    }
  };

  const getFarmingRecommendation = (weather) => {
    if (!weather) return '';
    
    const temp = weather.current.temperature;
    const rain = weather.current.rainfall;
    const humidity = weather.current.humidity;

    if (rain > 20) return 'Avoid field work. Good for rice paddies.';
    if (temp > 30 && humidity < 60) return 'Irrigation needed. Plant drought-resistant crops.';
    if (temp >= 20 && temp <= 25 && rain < 10) return 'Ideal for most crops. Good planting conditions.';
    if (temp < 15) return 'Protect sensitive crops. Consider greenhouses.';
    
    return 'Moderate conditions. Follow regular farming schedule.';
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
            { id: 'weather', label: 'Weather', icon: '🌤️', path: '/weather', active: true },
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
                <h1 className="text-2xl font-bold text-gray-800">Weather Intelligence</h1>
                <p className="text-gray-600">Farming-specific weather forecasts for Kenya</p>
              </div>

              {/* Last Updated */}
              <div className="text-sm text-gray-500">
                Updated: {new Date().toLocaleTimeString('en-KE')}
              </div>
            </div>
          </div>
        </header>

        {/* Weather Content */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Region Selector Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 sticky top-8">
                <h3 className="font-bold text-gray-800 mb-4">Select Region</h3>
                <div className="space-y-3">
                  {regions.map((region) => (
                    <button
                      key={region.id}
                      onClick={() => setSelectedRegion(region.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${
                        selectedRegion === region.id
                          ? 'bg-green-500 text-white border-green-500 shadow-lg'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-green-300 hover:bg-green-50'
                      }`}
                    >
                      <div className="font-semibold">{region.name}</div>
                      <div className={`text-sm mt-1 ${
                        selectedRegion === region.id ? 'text-green-100' : 'text-gray-500'
                      }`}>
                        {region.mainCrops.slice(0, 2).join(', ')}
                      </div>
                      <div className={`text-xs mt-1 ${
                        selectedRegion === region.id ? 'text-green-200' : 'text-gray-400'
                      }`}>
                        Altitude: {region.altitude}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Weather Legend */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-3">Weather Legend</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <span>☀️</span>
                      <span className="text-gray-600">Sunny - Good for fieldwork</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>🌧️</span>
                      <span className="text-gray-600">Rainy - Delay harvesting</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>🌤️</span>
                      <span className="text-gray-600">Partly cloudy - Ideal planting</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>⛈️</span>
                      <span className="text-gray-600">Storm - Seek shelter</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weather Dashboard */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-12 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading weather data...</p>
                </div>
              ) : weatherData && (
                <>
                  {/* Current Weather Card */}
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-2xl mb-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-3xl font-bold mb-2">
                          {regions.find(r => r.id === selectedRegion)?.name}
                        </h2>
                        <p className="text-blue-100 text-lg">Current Weather Conditions</p>
                      </div>
                      <div className="text-6xl">{weatherData.current.icon}</div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold">{weatherData.current.temperature}°C</div>
                        <div className="text-blue-100">Temperature</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{weatherData.current.humidity}%</div>
                        <div className="text-blue-100">Humidity</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{weatherData.current.wind} km/h</div>
                        <div className="text-blue-100">Wind Speed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{weatherData.current.rainfall}mm</div>
                        <div className="text-blue-100">Rainfall</div>
                      </div>
                    </div>

                    <div className="mt-6 text-center">
                      <div className="text-blue-100">
                        Feels like {weatherData.current.feelsLike}°C • {weatherData.current.condition}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 5-Day Forecast */}
                    <div className="lg:col-span-2">
                      <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                        <h3 className="font-bold text-gray-800 mb-6 text-xl">5-Day Forecast</h3>
                        <div className="space-y-4">
                          {weatherData.forecast.map((day, index) => (
                            <div key={index} className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 hover:border-green-300 transition-colors">
                              <div className="flex items-center space-x-4">
                                <span className="text-2xl">{day.icon}</span>
                                <div>
                                  <div className="font-semibold text-gray-800">{day.day}</div>
                                  <div className="text-gray-600 text-sm">{day.condition}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-bold text-gray-800">
                                  {day.high}° / {day.low}°
                                </div>
                                <div className="text-gray-600 text-sm">
                                  Rain: {day.rainChance}%
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Farming Alerts & Advice */}
                    <div className="space-y-6">
                      {/* Farming Alerts */}
                      <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                        <h3 className="font-bold text-gray-800 mb-4">Farming Alerts</h3>
                        <div className="space-y-3">
                          {weatherData.farmingAlerts.map((alert, index) => (
                            <div key={index} className={`p-3 rounded-2xl border ${getAlertColor(alert.type)}`}>
                              {alert.message}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Soil & Planting Info */}
                      <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                        <h3 className="font-bold text-gray-800 mb-4">Soil & Planting</h3>
                        <div className="space-y-4">
                          <div>
                            <div className="text-sm text-gray-600 mb-1">Soil Moisture</div>
                            <div className="font-semibold text-green-600">{weatherData.soilMoisture}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-1">Planting Advice</div>
                            <div className="font-semibold text-blue-600">{weatherData.plantingAdvice}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600 mb-1">AI Recommendation</div>
                            <div className="text-sm text-gray-700">
                              {getFarmingRecommendation(weatherData)}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
                        <h3 className="font-bold mb-3">Quick Actions</h3>
                        <div className="space-y-2">
                          <button className="w-full text-left p-3 bg-white/20 rounded-2xl hover:bg-white/30 transition-colors">
                            📧 Get Weather Alerts
                          </button>
                          <button className="w-full text-left p-3 bg-white/20 rounded-2xl hover:bg-white/30 transition-colors">
                            📱 Share with Farm Workers
                          </button>
                          <button className="w-full text-left p-3 bg-white/20 rounded-2xl hover:bg-white/30 transition-colors">
                            🌾 View Seasonal Calendar
                          </button>
                        </div>
                      </div>
                    </div>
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

export default Weather;