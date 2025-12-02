'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Chatbot from '../../components/Chatbot';

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const plans = [
    {
      name: 'Basic',
      price: 9.99,
      period: 'month',
      features: [
        'Access to 50+ courses',
        'HD video quality',
        'Mobile app access',
        'Email support',
      ],
      popular: false,
    },
    {
      name: 'Pro',
      price: 19.99,
      period: 'month',
      features: [
        'Access to all courses',
        'HD & 4K video quality',
        'Mobile & desktop app',
        'Priority email support',
        'Downloadable resources',
        'Certificate of completion',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 49.99,
      period: 'month',
      features: [
        'Everything in Pro',
        'Unlimited course access',
        '1-on-1 instructor sessions',
        '24/7 priority support',
        'Custom learning paths',
        'Team collaboration tools',
      ],
      popular: false,
    },
  ];

  const handleSubscribe = (planName) => {
    setSelectedPlan(planName);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedPlan(null);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Plan</span>
          </h1>
          <p className="text-xl text-gray-600">
            Unlock unlimited learning with our flexible subscription plans
          </p>
        </div>

        {showSuccess && (
          <div className="max-w-2xl mx-auto mb-8 glass-card bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg animate-fadeInUp">
            <div className="flex items-center">
              <span className="text-2xl mr-3">✓</span>
              <div>
                <p className="font-semibold">Subscription Successful!</p>
                <p className="text-sm">
                  You have successfully subscribed to the {selectedPlan} plan. Welcome to CourseMaster!
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass-card rounded-xl overflow-hidden transition-all hover:scale-105 transform ${
                plan.popular ? 'ring-2 ring-indigo-600 shadow-2xl' : ''
              } animate-fadeInUp`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleSubscribe(plan.name)}
                  className={`w-full py-3 rounded-lg font-semibold transition shadow-lg ${
                    plan.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-left">
            {[
              {
                q: 'Can I cancel anytime?',
                a: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.',
              },
              {
                q: 'Do you offer refunds?',
                a: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, contact us for a full refund.',
              },
              {
                q: 'Can I change plans later?',
                a: 'Absolutely! You can upgrade or downgrade your plan at any time from your account settings.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="glass-card p-6 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      <Chatbot />
    </div>
  );
}
