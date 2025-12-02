'use client';

import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Chatbot from '../../components/Chatbot';
import ReviewsSlider from '../../components/ReviewsSlider';
import Link from 'next/link';

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      title: 'Expert Instructors',
      description: 'Learn from industry experts with years of experience',
      icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    },
    {
      title: 'Flexible Learning',
      description: 'Study at your own pace, anytime, anywhere',
      icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
    },
    {
      title: 'Certificates',
      description: 'Get certified upon course completion',
      icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135810.png',
    },
    {
      title: 'Community Support',
      description: 'Join a community of learners and get help when needed',
      icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135768.png',
    },
  ];

  const stats = [
    { number: '10K+', label: 'Active Students', icon: '👥' },
    { number: '500+', label: 'Expert Instructors', icon: '👨‍🏫' },
    { number: '1000+', label: 'Online Courses', icon: '📚' },
    { number: '50+', label: 'Countries', icon: '🌍' },
  ];

  const categories = [
    { name: 'Web Development', icon: '💻' },
    { name: 'Data Science', icon: '📊' },
    { name: 'Design', icon: '🎨' },
    { name: 'Business', icon: '💼' },
    { name: 'Marketing', icon: '📈' },
    { name: 'Photography', icon: '📷' },
  ];

  const faqs = [
    {
      question: 'How do I enroll in a course?',
      answer: 'Simply browse our courses, click on any course that interests you, and click the "Enroll Now" button. You\'ll need to create an account if you haven\'t already.',
    },
    {
      question: 'Are the courses self-paced?',
      answer: 'Yes! All our courses are self-paced. You can learn at your own speed and access the content anytime, anywhere.',
    },
    {
      question: 'Do I get a certificate after completion?',
      answer: 'Absolutely! You\'ll receive a certificate of completion for every course you finish, which you can add to your resume or LinkedIn profile.',
    },
    {
      question: 'Can I access courses on mobile devices?',
      answer: 'Yes, our platform is fully responsive and works seamlessly on all devices including smartphones and tablets.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and PayPal. All transactions are secure and encrypted.',
    },
    {
      question: 'Is there a refund policy?',
      answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with your purchase, contact us for a full refund.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Section 1: Navbar */}
      <Navbar />

      {/* Section 2: Hero Banner - White/Light with Real Images */}
      <section className="relative min-h-screen flex items-center justify-start pt-20 overflow-hidden bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className={`${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
              <div className="inline-block mb-4 px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm font-semibold">
                🎓 Learn from the Best
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Learn Anything,<br />
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Anytime
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-600 leading-relaxed">
                Unlock your potential with thousands of courses from expert instructors. Start your learning journey today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/courses"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition text-lg shadow-xl hover:scale-105 transform inline-block text-center"
                >
                  Browse Courses
                </Link>
                <Link
                  href="/register"
                  className="bg-white border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-indigo-50 transition text-lg shadow-xl hover:scale-105 transform inline-block text-center"
                >
                  Get Started Free
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className={`hidden lg:block ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
              <div className="relative">
                <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-r from-indigo-400 to-purple-400 rounded-3xl transform rotate-6 opacity-20"></div>
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
                  alt="Learning"
                  className="relative rounded-3xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`text-center glass-card p-6 rounded-xl hover:shadow-xl transition-all hover:scale-105 transform ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Features */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Why Choose <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">CourseMaster?</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Everything you need to succeed in your learning journey
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`glass-card p-8 rounded-xl hover:shadow-2xl transition-all hover:scale-105 transform text-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-indigo-100 rounded-full flex items-center justify-center">
                  <img src={feature.icon} alt={feature.title} className="w-12 h-12 object-contain" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Popular Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Popular <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Courses</span>
            </h2>
            <p className="text-gray-600 text-lg">Start learning from our most popular courses</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Complete Web Development', price: 99, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop' },
              { title: 'Data Science with Python', price: 129, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop' },
              { title: 'UI/UX Design Masterclass', price: 89, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop' },
            ].map((course, index) => (
              <div
                key={index}
                className={`glass-card rounded-xl overflow-hidden hover:shadow-2xl transition-all hover:scale-105 transform ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-48 relative overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    Learn the fundamentals and advanced concepts in this comprehensive course.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-indigo-600 font-bold text-lg">${course.price}</span>
                    <Link
                      href="/courses"
                      className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center"
                    >
                      View Course <span className="ml-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/courses"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition inline-block shadow-xl hover:scale-105 transform"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Categories */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Explore <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Categories</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Discover courses in your area of interest
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={index}
                href="/courses"
                className={`glass-card p-6 rounded-lg text-center font-semibold text-gray-700 hover:text-indigo-600 transition-all hover:scale-110 transform ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <div>{category.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials - Slider */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            What Our <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Students Say</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Join thousands of satisfied learners
          </p>
          <ReviewsSlider />
        </div>
      </section>

      {/* Section 8: How It Works */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            How It <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Get started in three simple steps
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Sign Up', description: 'Create your free account in seconds', icon: '📝' },
              { step: '2', title: 'Choose Course', description: 'Browse and select your desired course', icon: '🎯' },
              { step: '3', title: 'Start Learning', description: 'Begin your learning journey immediately', icon: '🚀' },
            ].map((item, index) => (
              <div
                key={index}
                className={`text-center glass-card p-8 rounded-xl hover:shadow-xl transition-all hover:scale-105 transform ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-6xl mb-4">{item.icon}</div>
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: FAQ - Flex Layout */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            Frequently Asked <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Everything you need to know about CourseMaster
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of students already learning on CourseMaster
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-indigo-50 transition text-lg shadow-xl hover:scale-105 transform inline-block"
            >
              Get Started Free
            </Link>
            <Link
              href="/courses"
              className="bg-white/20 backdrop-blur-md text-white border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white/30 transition text-lg shadow-xl hover:scale-105 transform inline-block"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* AI Chatbot */}
      <Chatbot />
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`glass-card rounded-xl overflow-hidden transition-all ${isOpen ? 'shadow-xl' : ''}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition"
      >
        <span className="font-semibold text-gray-900 pr-4">{question}</span>
        <svg
          className={`w-5 h-5 text-indigo-600 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-gray-600 animate-fadeIn">
          {answer}
        </div>
      )}
    </div>
  );
}
