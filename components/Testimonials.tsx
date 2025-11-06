export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
  {/* Background Elements */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <div className="text-center mb-16">
      <div className="inline-flex items-center justify-center px-4 py-2 mb-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
        <span className="text-sm font-semibold text-blue-700 tracking-wide uppercase">Client Success Stories</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        Trusted by Industry Leaders
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        See how Imaginary Space has transformed businesses with innovative solutions
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {/* Testimonial 1 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-blue-200 transition-all duration-500 hover:-translate-y-2">
        <div className="flex items-center mb-6">
          <div className="relative">
            <img 
              src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg" 
              alt="Michael Chen"
              className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all duration-300"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
          </div>
          <div className="ml-4">
            <h4 className="font-bold text-gray-900 text-lg">Michael Chen</h4>
            <p className="text-sm text-gray-600">CTO, TechVentures Inc.</p>
          </div>
        </div>
        
        <div className="flex mb-4 text-yellow-400 text-lg">
          ⭐⭐⭐⭐⭐
        </div>
        
        <p className="text-gray-700 leading-relaxed mb-4 italic">
          "Imaginary Space rebuilt our entire data infrastructure in just 8 weeks. We went from processing 10,000 transactions per day to handling over 500,000 with zero downtime. Their AI-powered optimization reduced our server costs by 62% while improving response times by 3x."
        </p>
        
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
            </svg>
            <span>8-week project completion</span>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-purple-200 transition-all duration-500 hover:-translate-y-2">
        <div className="flex items-center mb-6">
          <div className="relative">
            <img 
              src="https://cdn.pixabay.com/photo/2017/08/01/08/29/woman-2563491_1280.jpg" 
              alt="Sarah Martinez"
              className="w-16 h-16 rounded-full object-cover ring-4 ring-purple-100 group-hover:ring-purple-200 transition-all duration-300"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
          </div>
          <div className="ml-4">
            <h4 className="font-bold text-gray-900 text-lg">Sarah Martinez</h4>
            <p className="text-sm text-gray-600">VP of Operations, GlobalRetail</p>
          </div>
        </div>
        
        <div className="flex mb-4 text-yellow-400 text-lg">
          ⭐⭐⭐⭐⭐
        </div>
        
        <p className="text-gray-700 leading-relaxed mb-4 italic">
          "Their machine learning model predicted our inventory needs with 94% accuracy, eliminating $2.3M in overstock waste annually. The automated reordering system they built saves our team 25 hours per week and has increased our stock availability from 78% to 97%."
        </p>
        
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
            </svg>
            <span>$2.3M annual savings</span>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-indigo-200 transition-all duration-500 hover:-translate-y-2">
        <div className="flex items-center mb-6">
          <div className="relative">
            <img 
              src="https://cdn.pixabay.com/photo/2016/11/29/03/35/man-1867175_1280.jpg" 
              alt="David Thompson"
              className="w-16 h-16 rounded-full object-cover ring-4 ring-indigo-100 group-hover:ring-indigo-200 transition-all duration-300"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
          </div>
          <div className="ml-4">
            <h4 className="font-bold text-gray-900 text-lg">David Thompson</h4>
            <p className="text-sm text-gray-600">CEO, FinanceFlow Solutions</p>
          </div>
        </div>
        
        <div className="flex mb-4 text-yellow-400 text-lg">
          ⭐⭐⭐⭐⭐
        </div>
        
        <p className="text-gray-700 leading-relaxed mb-4 italic">
          "The custom AI chatbot they developed handles 87% of our customer inquiries automatically, reducing our support ticket volume from 1,200 to 156 per week. Customer satisfaction scores jumped from 3.2 to 4.7 stars, and our support team can now focus on complex issues that truly need human expertise."
        </p>
        
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/>
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/>
            </svg>
            <span>87% automation rate</span>
          </div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-teal-200 transition-all duration-500 hover:-translate-y-2">
        <div className="flex items-center mb-6">
          <div className="relative">
            <img 
              src="https://cdn.pixabay.com/photo/2017/05/31/04/59/beautiful-2359121_1280.jpg" 
              alt="Emily Rodriguez"
              className="w-16 h-16 rounded-full object-cover ring-4 ring-teal-100 group-hover:ring-teal-200 transition-all duration-300"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
          </div>
          <div className="ml-4">
            <h4 className="font-bold text-gray-900 text-lg">Emily Rodriguez</h4>
            <p className="text-sm text-gray-600">Director of Marketing, BrandBoost</p>
          </div>
        </div>
        
        <div className="flex mb-4 text-yellow-400 text-lg">
          ⭐⭐⭐⭐⭐
        </div>
        
        <p className="text-gray-700 leading-relaxed mb-4 italic">
          "Their predictive analytics platform identified our highest-value customer segments with pinpoint accuracy. We reallocated our marketing budget based on their insights and saw a 340% ROI increase in just 4 months. Campaign conversion rates went from 2.1% to 8.7% - absolutely game-changing results."
        </p>
        
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd"/>
            </svg>
            <span>340% ROI increase</span>
          </div>
        </div>
      </div>

      {/* Testimonial 5 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-rose-200 transition-all duration-500 hover:-translate-y-2">
        <div className="flex items-center mb-6">
          <div className="relative">
            <img 
              src="https://cdn.pixabay.com/photo/2015/01/08/18/29/entrepreneur-593358_1280.jpg" 
              alt="James Wilson"
              className="w-16 h-16 rounded-full object-cover ring-4 ring-rose-100 group-hover:ring-rose-200 transition-all duration-300"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
          </div>
          <div className="ml-4">
            <h4 className="font-bold text-gray-900 text-lg">James Wilson</h4>
            <p className="text-sm text-gray-600">Founder, LogisticsPro</p>
          </div>
        </div>
        
        <div className="flex mb-4 text-yellow-400 text-lg">
          ⭐⭐⭐⭐⭐
        </div>
        
        <p className="text-gray-700 leading-relaxed mb-4 italic">
          "The route optimization AI they built cut our delivery times by 35% and fuel costs by $180,000 annually. Real-time tracking integration reduced customer service calls by 68%, and our on-time delivery rate improved from 82% to 96%. This technology paid for itself in 3 months."
        </p>
        
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
            </svg>
            <span>35% faster deliveries</span>
          </div>
        </div>
      </div>

      {/* Testimonial 6 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-amber-200 transition-all duration-500 hover:-translate-y-2">
        <div className="flex items-center mb-6">
          <div className="relative">
            <img 
              src="https://cdn.pixabay.com/photo/2016/11/21/14/53/man-1845814_1280.jpg" 
              alt="Alexandra Kim"
              className="w-16 h-16 rounded-full object-cover ring-4 ring-amber-100 group-hover:ring-amber-200 transition-all duration-300"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
          </div>
          <div className="ml-4">
            <h4 className="font-bold text-gray-900 text-lg">Alexandra Kim</h4>
            <p className="text-sm text-gray-600">COO, HealthTech Innovations</p>
          </div>
        </div>
        
        <div className="flex mb-4 text-yellow-400 text-lg">
          ⭐⭐⭐⭐⭐
        </div>
        
        <p className="text-gray-700 leading-relaxed mb-4 italic">
          "Their HIPAA-compliant patient management system streamlined our entire workflow. Appointment scheduling errors dropped from 12% to under 1%, patient wait times decreased by 40 minutes on average, and our staff productivity increased by 55%. The system handles 15,000 patient records flawlessly."
        </p>
        
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
            </svg>
            <span>55% productivity boost</span>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Stats Bar */}
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 shadow-xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div className="border-r border-white/20 last:border-r-0">
          <div className="text-4xl font-bold text-white mb-2">500+</div>
          <div className="text-blue-100 text-sm">Projects Delivered</div>
        </div>
        <div className="border-r border-white/20 last:border-r-0">
          <div className="text-4xl font-bold text-white mb-2">98%</div>
          <div className="text-blue-100 text-sm">Client Satisfaction</div>
        </div>
        <div className="border-r border-white/20 last:border-r-0">
          <div className="text-4xl font-bold text-white mb-2">$50M+</div>
          <div className="text-blue-100 text-sm">Client Savings</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-white mb-2">24/7</div>
          <div className="text-blue-100 text-sm">Support Available</div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}