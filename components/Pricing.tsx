export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20 px-4">
  {/* Background cosmic elements */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
  </div>

  <div className="relative z-10 max-w-4xl mx-auto">
    {/* Header */}
    <div className="text-center mb-16">
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
        Imaginary Space
      </h1>
      <p className="text-xl text-blue-200 mb-4 font-light">
        Transform Your Vision Into Reality
      </p>
      <p className="text-lg text-gray-300 max-w-2xl mx-auto">
        Get access to cutting-edge AI solutions and expert software development. One investment. Unlimited possibilities.
      </p>
    </div>

    {/* Single Pricing Card */}
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-blue-600 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Complete Solution</h2>
          <p className="text-blue-100 text-sm">Everything you need to succeed</p>
        </div>

        {/* Price Section */}
        <div className="px-8 py-8 text-center border-b border-gray-200">
          <div className="text-5xl font-bold text-gray-900">$29</div>
          <p className="text-gray-600 mt-2 font-medium">One-time payment</p>
          <p className="text-gray-500 text-sm mt-3">No subscriptions. No hidden fees.</p>
        </div>

        {/* Features List */}
        <div className="px-8 py-8">
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm">Custom AI Integration</p>
                <p className="text-gray-600 text-xs mt-1">Machine learning solutions tailored to your needs</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm">End-to-End Development</p>
                <p className="text-gray-600 text-xs mt-1">Modern tech stack with proven methodologies</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm">Proven Track Record</p>
                <p className="text-gray-600 text-xs mt-1">Measurable results and client success stories</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm">Expert Team</p>
                <p className="text-gray-600 text-xs mt-1">Transparent, experienced AI engineers and developers</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm">Agile Collaboration</p>
                <p className="text-gray-600 text-xs mt-1">Continuous partnership and iterative development</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm">Post-Launch Support</p>
                <p className="text-gray-600 text-xs mt-1">Ongoing optimization and continuous improvement</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=8234494f-b3ec-4df2-89e1-f3dede58f5f2'}
            className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            Get Your Website - $29
          </button>

          <p className="text-center text-gray-500 text-xs mt-4">
            Secure payment via Stripe • Instant access
          </p>
        </div>
      </div>
    </div>

    {/* Trust Badges */}
    <div className="mt-12 text-center">
      <p className="text-gray-400 text-sm mb-4">Trusted by innovative companies</p>
      <div className="flex justify-center items-center gap-8 flex-wrap">
        <div className="text-gray-500 text-xs font-semibold">✓ 100% Secure</div>
        <div className="text-gray-500 text-xs font-semibold">✓ Money-Back Guarantee</div>
        <div className="text-gray-500 text-xs font-semibold">✓ Expert Support</div>
      </div>
    </div>
  </div>
</div>
  );
}