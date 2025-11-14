import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Chinedu Okoro',
      role: 'Maize Farmer',
      location: 'Oyo State',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      story: 'I was struggling with low yields and poor market prices. AgriSphere connected me with direct buyers and the AI coach helped me optimize my planting schedule.',
      results: {
        before: '₦1.2M/year',
        after: '₦3.8M/year',
        improvement: '217% increase'
      },
      rating: 5,
      featured: true
    },
    {
      id: 2,
      name: 'Amina Mohammed',
      role: 'Vegetable Farmer',
      location: 'Kano State',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      story: 'The community feature helped me connect with other women farmers. We now share resources and get better prices by selling together.',
      results: {
        before: '₦800K/year',
        after: '₦2.1M/year',
        improvement: '162% increase'
      },
      rating: 5,
      featured: true
    },
    {
      id: 3,
      name: 'Emeka Nwosu',
      role: 'Poultry Farmer',
      location: 'Enugu State',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      story: 'AgriSphere weather alerts saved my chickens during the last storm. The AI coach helped me prevent disease outbreaks.',
      results: {
        before: '45% mortality',
        after: '12% mortality',
        improvement: '73% reduction'
      },
      rating: 5,
      featured: false
    },
    {
      id: 4,
      name: 'Funke Adebayo',
      role: 'Cassava Farmer',
      location: 'Ogun State',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      story: 'I accessed an NGO grant through AgriSphere that helped me buy modern farming equipment. My productivity has tripled!',
      results: {
        before: '2 acres',
        after: '6 acres',
        improvement: '200% expansion'
      },
      rating: 5,
      featured: false
    },
    {
      id: 5,
      name: 'Ibrahim Sani',
      role: 'Rice Farmer',
      location: 'Kebbi State',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      story: 'The marketplace feature eliminated middlemen. I now sell directly to supermarkets and get 40% better prices.',
      results: {
        before: '₦1.5M/year',
        after: '₦3.5M/year',
        improvement: '133% increase'
      },
      rating: 5,
      featured: false
    },
    {
      id: 6,
      name: 'Grace Oluwaseun',
      role: 'Fish Farmer',
      location: 'Lagos State',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      story: 'AgriSphere helped me scale from a small pond to a commercial fish farm. The learning resources were invaluable.',
      results: {
        before: '500 fish/month',
        after: '3,000 fish/month',
        improvement: '500% growth'
      },
      rating: 5,
      featured: false
    }
  ];

  const featuredTestimonials = testimonials.filter(t => t.featured);
  const regularTestimonials = testimonials.filter(t => !t.featured);

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-gradient-to-br from-white to-green-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-100 rounded-full translate-y-1/2 -translate-x-1/2 opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 mb-6 bg-green-100 rounded-full border border-green-200">
            <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">
              💫 Real Stories
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Farmers Are
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600"> Transforming Their Lives</span>
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            See how AgriSphere helped real farmers across Nigeria increase their income, 
            improve yields, and build sustainable farming businesses.
          </p>
        </div>

        {/* Featured Testimonials - Large Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {featuredTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-3xl shadow-2xl border border-green-100 p-8 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="flex items-start space-x-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-2xl object-cover border-4 border-green-100"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{testimonial.name}</h3>
                      <p className="text-green-600 font-semibold">{testimonial.role}</p>
                      <p className="text-gray-500 text-sm">{testimonial.location}</p>
                    </div>
                    <div className="flex text-yellow-400">
                      {'★'.repeat(testimonial.rating)}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed italic">
                    "{testimonial.story}"
                  </p>
                  
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-200">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Before</div>
                        <div className="text-lg font-bold text-gray-700 line-through">{testimonial.results.before}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-1">After AgriSphere</div>
                        <div className="text-lg font-bold text-green-600">{testimonial.results.after}</div>
                      </div>
                    </div>
                    <div className="text-center mt-3">
                      <span className="inline-block px-3 py-1 bg-green-500 text-white text-sm font-semibold rounded-full">
                        {testimonial.results.improvement}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Regular Testimonials - Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {regularTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-bold text-gray-800">{testimonial.name}</h3>
                  <p className="text-green-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 leading-relaxed italic">
                "{testimonial.story}"
              </p>
              
              <div className="flex justify-between items-center">
                <div className="text-green-500 font-bold text-sm">
                  {testimonial.results.improvement}
                </div>
                <div className="flex text-yellow-400 text-sm">
                  {'★'.repeat(testimonial.rating)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="bg-white rounded-3xl shadow-lg border border-green-200 p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600">5,000+</div>
              <div className="text-gray-600">Farmers Transformed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">₦2.1B+</div>
              <div className="text-gray-600">Additional Income</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">98%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">36</div>
              <div className="text-gray-600">States Covered</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-xl text-gray-600 mb-6">
            Ready to write your own success story?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-200">
            Join Successful Farmers Today 🌟
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;