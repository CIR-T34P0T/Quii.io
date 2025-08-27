import React, { useState } from 'react';
import { 
  Rocket, 
  Users, 
  TrendingUp, 
  Heart, 
  Star, 
  ArrowRight, 
  CheckCircle, 
  Mail, 
  Phone, 
  MapPin,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Quii.io</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors">Pricing</a>
              <a href="#faq" className="text-gray-700 hover:text-blue-600 transition-colors">FAQ</a>
              <a href="#contact" className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-orange-600 transition-all duration-200 transform hover:scale-105">
                👉 Scale With Quii.io
              </a>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
                <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors">Pricing</a>
                <a href="#faq" className="text-gray-700 hover:text-blue-600 transition-colors">FAQ</a>
                <a href="#contact" className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-2 rounded-lg font-semibold text-center">
                  👉 Scale With Quii.io
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              🚀 Quii.io helps you{' '}
              <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                scale technical teams
              </span>{' '}
              and launch projects faster
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
              Bold solutions. Warm partnerships. We empower companies to maximize their technical resources and help investors bring their big ideas to life.
            </p>
            
            <div className="animate-slide-up animation-delay-400">
              <a 
                href="#contact" 
                className="inline-flex items-center bg-gradient-to-r from-blue-600 to-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                👉 Scale With Quii.io
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why teams and investors choose Quii.io:
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Enterprise-Ready Scaling",
                description: "Grow your technical teams without limits — scale infrastructure, people, and processes seamlessly."
              },
              {
                icon: <Rocket className="w-8 h-8" />,
                title: "Investor-Friendly Projects",
                description: "We bridge great ideas with great execution, turning funding into successful launches."
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: "Performance by Design",
                description: "Our solutions are engineered for speed, reliability, and sustainable growth."
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Partnership Beyond Tech",
                description: "More than code — we offer guidance, strategy, and support to ensure long-term success."
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-orange-500 rounded-xl flex items-center justify-center text-white mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 sm:p-12">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-300 fill-current" />
              ))}
            </div>
            <blockquote className="text-xl sm:text-2xl text-white font-medium mb-6 leading-relaxed">
              "Quii.io gave us the confidence to scale globally. Their mix of technical brilliance and human touch is unmatched."
            </blockquote>
            <cite className="text-white/80 font-semibold">— CTO, ScaleUp Corp</cite>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Transparent. Flexible. Growth-Aligned.
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We don't believe in one-size-fits-all. Whether you're a company scaling fast or an investor starting fresh, our engagement models flex to your needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Project Kickstart",
                description: "Ideal for new ventures & investor-backed ideas.",
                features: ["Project planning & strategy", "Technical team assembly", "MVP development", "Launch support"]
              },
              {
                title: "Team Expansion",
                description: "Designed for enterprises growing technical capacity.",
                features: ["Scalable team integration", "Infrastructure optimization", "Process automation", "Ongoing support"],
                featured: true
              },
              {
                title: "Custom Partnership",
                description: "Tailored strategies for complex scaling challenges.",
                features: ["Bespoke solutions", "Strategic consulting", "Long-term partnership", "Executive guidance"]
              }
            ].map((plan, index) => (
              <div 
                key={index}
                className={`p-8 rounded-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  plan.featured 
                    ? 'bg-gradient-to-br from-blue-600 to-orange-500 text-white shadow-2xl scale-105' 
                    : 'bg-gray-50 hover:shadow-xl'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-4 ${plan.featured ? 'text-white' : 'text-gray-900'}`}>
                  {plan.title}
                </h3>
                <p className={`mb-6 ${plan.featured ? 'text-white/90' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className={`w-5 h-5 mr-3 ${plan.featured ? 'text-white' : 'text-green-500'}`} />
                      <span className={plan.featured ? 'text-white' : 'text-gray-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                  plan.featured 
                    ? 'bg-white text-blue-600 hover:bg-gray-100' 
                    : 'bg-gradient-to-r from-blue-600 to-orange-500 text-white hover:from-blue-700 hover:to-orange-600'
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-lg text-gray-600 mb-6">
              Let's talk and create a plan that works for you.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              👉 Scale With Quii.io
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: "What makes Quii.io different?",
                answer: "We blend bold innovation with a warm partnership approach — scaling teams while keeping people first."
              },
              {
                question: "Can Quii.io work with investors who are new to tech projects?",
                answer: "Absolutely. We guide investors at every step, from planning to successful launch."
              },
              {
                question: "How fast can we scale with Quii.io?",
                answer: "Most partners see noticeable results in weeks, with sustainable growth strategies for the long run."
              },
              {
                question: "Is Quii.io suitable for enterprises?",
                answer: "Yes. We're built for medium to large companies that need reliable, enterprise-grade scaling."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <button
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to scale?
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Tell us about your company or project, and let's explore how Quii.io can accelerate your growth.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-2xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Company
                </label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Your company name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  I am a... *
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                  <option>Select your role</option>
                  <option>Company Executive/CTO</option>
                  <option>Investor</option>
                  <option>Startup Founder</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tell us about your project or scaling needs *
                </label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  placeholder="Describe your technical challenges, project goals, or scaling requirements..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-orange-500 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                👉 Scale With Quii.io
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-orange-500 rounded-lg flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Quii.io</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Bold solutions. Warm partnerships. Empowering companies and investors to scale technical teams and launch projects faster.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-gray-400">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>hello@quii.io</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Team Scaling</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Project Launch</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Technical Strategy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investment Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Quii.io. All rights reserved. Scale teams. Launch faster.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;