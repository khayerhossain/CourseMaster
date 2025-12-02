'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import Chatbot from '../../../components/Chatbot';

export default function CourseDetailsPage() {
  const params = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/courses/${params.id}`
        );
        const data = await response.json();
        if (data.success) {
          setCourse(data.data);
        } else {
          setError('Course not found');
        }
      } catch (err) {
        setError('Failed to load course');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchCourse();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading course...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-red-600 text-lg">{error || 'Course not found'}</p>
            <Link
              href="/courses"
              className="mt-4 inline-block text-indigo-600 hover:text-indigo-700"
            >
              ← Back to Courses
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
        <Link
          href="/courses"
          className="text-indigo-600 hover:text-indigo-700 mb-6 inline-block font-medium"
        >
          ← Back to Courses
        </Link>

        <div className="glass-card rounded-xl shadow-2xl overflow-hidden animate-fadeInUp">
          {/* Course Header */}
          <div className="relative h-64 md:h-96 bg-gradient-to-r from-indigo-400 to-purple-400">
            {course.thumbnail ? (
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"></div>
            )}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h1 className="text-3xl md:text-5xl font-bold text-white text-center px-4">
                {course.title}
              </h1>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <span className="inline-block glass-card bg-indigo-100 text-indigo-800 text-sm px-3 py-1 rounded-full mb-4">
                    {course.category}
                  </span>
                  <p className="text-gray-600 mb-4 text-lg">
                    Instructor: <span className="font-semibold text-gray-900">{course.instructor}</span>
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">{course.description}</p>
                </div>

                {/* Syllabus */}
                <div className="mt-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Course Syllabus</h2>
                  {course.lessons && course.lessons.length > 0 ? (
                    <div className="space-y-3">
                      {course.lessons.map((lesson, index) => (
                        <div
                          key={index}
                          className="glass-card border border-gray-200 rounded-lg p-4 hover:bg-white/80 transition-all hover:scale-[1.02] transform"
                        >
                          <div className="flex items-center">
                            <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                              {index + 1}
                            </span>
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                              {lesson.videoUrl && (
                                <a
                                  href={lesson.videoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-indigo-600 hover:text-indigo-700 mt-1 inline-block font-medium"
                                >
                                  Watch Video →
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600 glass-card p-4 rounded-lg">No lessons available yet.</p>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="glass-card bg-gray-50 rounded-lg p-6 sticky top-24">
                  <div className="mb-6">
                    <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                      ${course.price}
                    </div>
                    <p className="text-gray-600">One-time payment</p>
                  </div>

                  <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg mb-4">
                    Enroll Now
                  </button>

                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <h3 className="font-semibold text-gray-900 mb-3">What's Included</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        Lifetime access
                      </li>
                      <li className="flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        {course.lessons?.length || 0} lessons
                      </li>
                      <li className="flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        Certificate of completion
                      </li>
                      <li className="flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        Community support
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <Chatbot />
    </div>
  );
}
