'use client';

import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ReviewsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'John Doe',
      role: 'Software Developer',
      content: 'CourseMaster transformed my career. The courses are comprehensive and the instructors are amazing! I landed my dream job after completing the Web Development course.',
      rating: 5,
    },
    {
      name: 'Jane Smith',
      role: 'Data Analyst',
      content: 'I learned everything I needed to switch careers. The platform is user-friendly and the content is top-notch. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Mike Johnson',
      role: 'UI Designer',
      content: 'Best investment I\'ve made in my education. The design courses are exceptional and practical. The community support is incredible.',
      rating: 5,
    },
    {
      name: 'Sarah Williams',
      role: 'Marketing Manager',
      content: 'The digital marketing course exceeded my expectations. Real-world examples and actionable strategies. Worth every penny!',
      rating: 5,
    },
    {
      name: 'David Chen',
      role: 'Data Scientist',
      content: 'Outstanding data science curriculum. The instructors break down complex concepts into digestible lessons. Game changer!',
      rating: 5,
    },
    {
      name: 'Emily Davis',
      role: 'Product Manager',
      content: 'The business courses helped me understand product management better. Practical insights and real-world case studies.',
      rating: 5,
    },
    {
      name: 'Robert Brown',
      role: 'Full Stack Developer',
      content: 'Amazing platform! The courses are well-structured and the community is very supportive. Highly recommended!',
      rating: 5,
    },
  ];

  const reviewsPerPage = 3;
  const maxIndex = Math.max(0, testimonials.length - reviewsPerPage);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [maxIndex]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const visibleReviews = testimonials.slice(currentIndex, currentIndex + reviewsPerPage);

  return (
    <div className="relative w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleReviews.map((testimonial, index) => (
          <div 
            key={currentIndex + index} 
            className="glass-card p-6 rounded-xl hover:shadow-2xl transition-all hover:scale-105 transform"
          >
            <div className="flex justify-center mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-700 mb-6 italic text-base leading-relaxed">
              "{testimonial.content}"
            </p>
            <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-lg">
                  {testimonial.name[0]}
                </span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      {testimonials.length > reviewsPerPage && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-indigo-50 text-indigo-600 p-3 rounded-full shadow-xl transition z-10 border-2 border-indigo-100"
            aria-label="Previous reviews"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-indigo-50 text-indigo-600 p-3 rounded-full shadow-xl transition z-10 border-2 border-indigo-100"
            aria-label="Next reviews"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {testimonials.length > reviewsPerPage && (
        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-indigo-600 w-8' 
                  : 'bg-gray-300 w-2 hover:bg-gray-400'
              }`}
              aria-label={`Go to review set ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}


