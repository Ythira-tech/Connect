import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Learning = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [enrolledCourses, setEnrolledCourses] = useState([1, 3]); // Sample enrolled course IDs

  // Learning categories
  const categories = [
    { id: 'all', name: 'All Courses', icon: '📚' },
    { id: 'crops', name: 'Crop Farming', icon: '🌽' },
    { id: 'livestock', name: 'Livestock', icon: '🐄' },
    { id: 'technology', name: 'Modern Farming', icon: '🤖' },
    { id: 'business', name: 'Farm Business', icon: '💼' },
    { id: 'sustainability', name: 'Sustainable Farming', icon: '🌍' },
    { id: 'pests', name: 'Pest Control', icon: '🐛' },
    { id: 'soil', name: 'Soil Management', icon: '🧪' }
  ];

  // Sample courses with Kenyan context
  const courses = [
    {
      id: 1,
      title: 'Maize Farming Mastery',
      category: 'crops',
      level: 'Beginner',
      duration: '4 weeks',
      lessons: 12,
      instructor: 'Dr. James Mwangi',
      rating: 4.8,
      students: 1247,
      image: '🌽',
      description: 'Complete guide to successful maize farming in Kenyan conditions',
      objectives: ['Soil preparation', 'Seed selection', 'Pest management', 'Harvesting techniques'],
      enrolled: true,
      progress: 65
    },
    {
      id: 2,
      title: 'Dairy Farming for Profit',
      category: 'livestock',
      level: 'Intermediate',
      duration: '6 weeks',
      lessons: 18,
      instructor: 'Sarah Wanjiku',
      rating: 4.7,
      students: 892,
      image: '🐄',
      description: 'Maximize milk production and profitability in dairy farming',
      objectives: ['Breed selection', 'Feeding strategies', 'Milk quality', 'Business management'],
      enrolled: false,
      progress: 0
    },
    {
      id: 3,
      title: 'Organic Vegetable Farming',
      category: 'crops',
      level: 'Beginner',
      duration: '3 weeks',
      lessons: 8,
      instructor: 'Green Farms Kenya',
      rating: 4.9,
      students: 1563,
      image: '🍅',
      description: 'Grow healthy organic vegetables for home and market',
      objectives: ['Organic practices', 'Compost making', 'Natural pest control', 'Market ready'],
      enrolled: true,
      progress: 100
    },
    {
      id: 4,
      title: 'Coffee Farming Excellence',
      category: 'crops',
      level: 'Advanced',
      duration: '8 weeks',
      lessons: 24,
      instructor: 'Coffee Board Kenya',
      rating: 4.6,
      students: 567,
      image: '☕',
      description: 'Specialty coffee production for Kenyan highlands',
      objectives: ['Quality standards', 'Processing methods', 'Export readiness', 'Premium pricing'],
      enrolled: false,
      progress: 0
    },
    {
      id: 5,
      title: 'Poultry Farming Basics',
      category: 'livestock',
      level: 'Beginner',
      duration: '4 weeks',
      lessons: 10,
      instructor: 'Poultry Experts KE',
      rating: 4.5,
      students: 2341,
      image: '🐔',
      description: 'Start and manage successful poultry farming operation',
      objectives: ['Brooder management', 'Feeding programs', 'Disease prevention', 'Egg production'],
      enrolled: false,
      progress: 0
    },
    {
      id: 6,
      title: 'Smart Irrigation Systems',
      category: 'technology',
      level: 'Intermediate',
      duration: '5 weeks',
      lessons: 14,
      instructor: 'AgriTech Kenya',
      rating: 4.4,
      students: 678,
      image: '💧',
      description: 'Modern irrigation techniques for water conservation',
      objectives: ['System design', 'Water management', 'Cost analysis', 'Maintenance'],
      enrolled: false,
      progress: 0
    }
  ];

  // Tutorials and quick guides
  const tutorials = [
    {
      id: 1,
      title: 'How to Test Soil pH',
      duration: '15 min',
      type: 'video',
      level: 'Beginner',
      image: '🧪'
    },
    {
      id: 2,
      title: 'Making Organic Compost',
      duration: '20 min',
      type: 'article',
      level: 'Beginner',
      image: '🌿'
    },
    {
      id: 3,
      title: 'Identifying Common Crop Diseases',
      duration: '25 min',
      type: 'interactive',
      level: 'Intermediate',
      image: '🔍'
    },
    {
      id: 4,
      title: 'Farm Record Keeping',
      duration: '30 min',
      type: 'video',
      level: 'Beginner',
      image: '📊'
    }
  ];

  // Filter courses based on category and search
  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const enrolledCoursesList = courses.filter(course => enrolledCourses.includes(course.id));
  const completedCourses = enrolledCoursesList.filter(course => course.progress === 100);

  const enrollInCourse = (courseId) => {
    setEnrolledCourses(prev => [...prev, courseId]);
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
            { id: 'learning', label: 'Learning', icon: '📚', path: '/learning', active: true },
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
                <h1 className="text-2xl font-bold text-gray-800">Learning Center</h1>
                <p className="text-gray-600">Grow your farming knowledge and skills</p>
              </div>

              {/* Learning Stats */}
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="text-center">
                  <div className="font-bold text-green-600">{enrolledCoursesList.length}</div>
                  <div>Enrolled</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-green-600">{completedCourses.length}</div>
                  <div>Completed</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Learning Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Search and Stats */}
          <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Search Courses</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for courses, topics, or instructors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <span className="absolute left-4 top-3 text-gray-500 text-lg">🔍</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-2xl border border-green-200">
                  <div className="text-2xl font-bold text-green-600">12+</div>
                  <div className="text-gray-600 text-sm">Courses Available</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-2xl border border-blue-200">
                  <div className="text-2xl font-bold text-blue-600">5K+</div>
                  <div className="text-gray-600 text-sm">Farmers Learning</div>
                </div>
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

                {/* Quick Tutorials */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-4">Quick Tutorials</h4>
                  <div className="space-y-3">
                    {tutorials.map((tutorial) => (
                      <div key={tutorial.id} className="flex items-center space-x-3 p-3 rounded-2xl border border-gray-200 hover:border-green-300 transition-colors">
                        <span className="text-2xl">{tutorial.image}</span>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800 text-sm">{tutorial.title}</div>
                          <div className="text-gray-500 text-xs">{tutorial.duration} • {tutorial.level}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Courses Content */}
            <div className="lg:col-span-3">
              {/* My Learning Progress */}
              {enrolledCoursesList.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">My Learning Journey</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {enrolledCoursesList.map((course) => (
                      <div key={course.id} className="bg-white rounded-2xl shadow-lg border border-green-100 p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                            <span className="text-2xl text-white">{course.image}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-800 text-lg mb-2">{course.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                              <span>{course.duration}</span>
                              <span>{course.lessons} lessons</span>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                                course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                                'bg-purple-100 text-purple-700'
                              }`}>
                                {course.level}
                              </span>
                            </div>
                            
                            {/* Progress Bar */}
                            <div className="mb-3">
                              <div className="flex justify-between text-sm text-gray-600 mb-1">
                                <span>Progress</span>
                                <span>{course.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${course.progress}%` }}
                                ></div>
                              </div>
                            </div>

                            <button className="w-full py-2 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors">
                              {course.progress === 100 ? '🎉 Course Completed' : 'Continue Learning'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Available Courses */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Available Courses
                  <span className="text-green-600 text-lg ml-2">({filteredCourses.length})</span>
                </h2>

                {filteredCourses.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-12 text-center">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">No courses found</h3>
                    <p className="text-gray-600">Try adjusting your search or category filters</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredCourses.map((course) => (
                      <div key={course.id} className="bg-white rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        {/* Course Header */}
                        <div className="p-6 border-b border-gray-100">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                                <span className="text-xl text-white">{course.image}</span>
                              </div>
                              <div>
                                <h3 className="font-bold text-gray-800 text-lg">{course.title}</h3>
                                <p className="text-gray-600 text-sm">by {course.instructor}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center text-yellow-400 text-sm">
                                {'★'.repeat(Math.floor(course.rating))}
                                <span className="text-gray-400 ml-1">({course.rating})</span>
                              </div>
                              <div className="text-gray-500 text-sm">{course.students.toLocaleString()} students</div>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-4">{course.description}</p>

                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <span>⏱️</span>
                              <span>{course.duration}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <span>📖</span>
                              <span>{course.lessons} lessons</span>
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                              course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                              {course.level}
                            </span>
                          </div>
                        </div>

                        {/* Course Objectives */}
                        <div className="p-6">
                          <h4 className="font-semibold text-gray-800 mb-3">You'll Learn:</h4>
                          <ul className="space-y-2 mb-6">
                            {course.objectives.slice(0, 3).map((objective, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-600">
                                <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                                  <span className="text-green-500 text-xs">✓</span>
                                </span>
                                {objective}
                              </li>
                            ))}
                          </ul>

                          {course.enrolled ? (
                            <button className="w-full py-3 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors">
                              Continue Learning ›
                            </button>
                          ) : (
                            <button 
                              onClick={() => enrollInCourse(course.id)}
                              className="w-full py-3 bg-green-500 text-white font-semibold rounded-2xl hover:bg-green-600 transition-colors"
                            >
                              Enroll for Free
                            </button>
                          )}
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
    </div>
  );
};

export default Learning;