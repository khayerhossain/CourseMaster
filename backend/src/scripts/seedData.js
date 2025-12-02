require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');
const connectDB = require('../../config/db');

const courses = [
  {
    title: 'Complete Web Development Bootcamp',
    description: 'Master web development from scratch. Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build real-world projects and become a full-stack developer.',
    instructor: 'Sarah Johnson',
    price: 99,
    category: 'Web Development',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    lessons: [
      { title: 'Introduction to Web Development', videoUrl: 'https://example.com/video1' },
      { title: 'HTML Fundamentals', videoUrl: 'https://example.com/video2' },
      { title: 'CSS Styling and Layout', videoUrl: 'https://example.com/video3' },
      { title: 'JavaScript Basics', videoUrl: 'https://example.com/video4' },
      { title: 'React Framework Deep Dive', videoUrl: 'https://example.com/video5' },
      { title: 'Node.js and Express', videoUrl: 'https://example.com/video6' },
      { title: 'Database Integration with MongoDB', videoUrl: 'https://example.com/video7' },
      { title: 'Deployment and Hosting', videoUrl: 'https://example.com/video8' },
    ],
  },
  {
    title: 'Data Science with Python',
    description: 'Learn data science, machine learning, and data visualization using Python. Work with pandas, numpy, matplotlib, and scikit-learn.',
    instructor: 'Dr. Michael Chen',
    price: 129,
    category: 'Data Science',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    lessons: [
      { title: 'Python Basics for Data Science', videoUrl: 'https://example.com/video9' },
      { title: 'Data Manipulation with Pandas', videoUrl: 'https://example.com/video10' },
      { title: 'Data Visualization', videoUrl: 'https://example.com/video11' },
      { title: 'Statistical Analysis', videoUrl: 'https://example.com/video12' },
      { title: 'Machine Learning Fundamentals', videoUrl: 'https://example.com/video13' },
      { title: 'Deep Learning with TensorFlow', videoUrl: 'https://example.com/video14' },
    ],
  },
  {
    title: 'UI/UX Design Masterclass',
    description: 'Master the art of user interface and user experience design. Learn design principles, prototyping, and user research methods.',
    instructor: 'Emily Rodriguez',
    price: 89,
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    lessons: [
      { title: 'Introduction to UI/UX Design', videoUrl: 'https://example.com/video15' },
      { title: 'Design Principles and Theory', videoUrl: 'https://example.com/video16' },
      { title: 'Wireframing and Prototyping', videoUrl: 'https://example.com/video17' },
      { title: 'User Research Methods', videoUrl: 'https://example.com/video18' },
      { title: 'Figma Mastery', videoUrl: 'https://example.com/video19' },
      { title: 'Design Systems', videoUrl: 'https://example.com/video20' },
    ],
  },
  {
    title: 'Digital Marketing Strategy',
    description: 'Learn comprehensive digital marketing strategies including SEO, social media marketing, content marketing, and email campaigns.',
    instructor: 'James Wilson',
    price: 79,
    category: 'Marketing',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    lessons: [
      { title: 'Digital Marketing Overview', videoUrl: 'https://example.com/video21' },
      { title: 'SEO Fundamentals', videoUrl: 'https://example.com/video22' },
      { title: 'Social Media Marketing', videoUrl: 'https://example.com/video23' },
      { title: 'Content Marketing Strategy', videoUrl: 'https://example.com/video24' },
      { title: 'Email Marketing Campaigns', videoUrl: 'https://example.com/video25' },
      { title: 'Analytics and Measurement', videoUrl: 'https://example.com/video26' },
    ],
  },
  {
    title: 'Business Analytics and Strategy',
    description: 'Learn to analyze business data, make data-driven decisions, and develop strategic business plans.',
    instructor: 'Dr. Lisa Anderson',
    price: 149,
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    lessons: [
      { title: 'Introduction to Business Analytics', videoUrl: 'https://example.com/video27' },
      { title: 'Data Collection and Analysis', videoUrl: 'https://example.com/video28' },
      { title: 'Strategic Planning', videoUrl: 'https://example.com/video29' },
      { title: 'Financial Analysis', videoUrl: 'https://example.com/video30' },
      { title: 'Market Research', videoUrl: 'https://example.com/video31' },
    ],
  },
  {
    title: 'Photography Fundamentals',
    description: 'Master the art of photography. Learn composition, lighting, camera settings, and post-processing techniques.',
    instructor: 'David Thompson',
    price: 69,
    category: 'Photography',
    thumbnail: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800',
    lessons: [
      { title: 'Camera Basics and Settings', videoUrl: 'https://example.com/video32' },
      { title: 'Composition Techniques', videoUrl: 'https://example.com/video33' },
      { title: 'Understanding Light', videoUrl: 'https://example.com/video34' },
      { title: 'Portrait Photography', videoUrl: 'https://example.com/video35' },
      { title: 'Landscape Photography', videoUrl: 'https://example.com/video36' },
      { title: 'Post-Processing with Lightroom', videoUrl: 'https://example.com/video37' },
    ],
  },
  {
    title: 'Advanced React Patterns',
    description: 'Deep dive into advanced React patterns, hooks, performance optimization, and state management.',
    instructor: 'Alex Martinez',
    price: 119,
    category: 'Web Development',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    lessons: [
      { title: 'Advanced Hooks Patterns', videoUrl: 'https://example.com/video38' },
      { title: 'Performance Optimization', videoUrl: 'https://example.com/video39' },
      { title: 'State Management with Context', videoUrl: 'https://example.com/video40' },
      { title: 'Server Components', videoUrl: 'https://example.com/video41' },
      { title: 'Testing React Applications', videoUrl: 'https://example.com/video42' },
    ],
  },
  {
    title: 'Machine Learning for Beginners',
    description: 'Start your machine learning journey. Learn algorithms, model training, and real-world applications.',
    instructor: 'Dr. Priya Sharma',
    price: 139,
    category: 'Data Science',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',
    lessons: [
      { title: 'Introduction to Machine Learning', videoUrl: 'https://example.com/video43' },
      { title: 'Supervised Learning', videoUrl: 'https://example.com/video44' },
      { title: 'Unsupervised Learning', videoUrl: 'https://example.com/video45' },
      { title: 'Neural Networks Basics', videoUrl: 'https://example.com/video46' },
      { title: 'Model Evaluation', videoUrl: 'https://example.com/video47' },
    ],
  },
  {
    title: 'Full Stack JavaScript Development',
    description: 'Build complete web applications using JavaScript, React, Node.js, Express, and MongoDB. From frontend to backend.',
    instructor: 'Ryan Cooper',
    price: 149,
    category: 'Web Development',
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
    lessons: [
      { title: 'JavaScript ES6+ Features', videoUrl: 'https://example.com/video48' },
      { title: 'React Advanced Concepts', videoUrl: 'https://example.com/video49' },
      { title: 'Node.js Backend Development', videoUrl: 'https://example.com/video50' },
      { title: 'RESTful API Design', videoUrl: 'https://example.com/video51' },
      { title: 'Authentication & Security', videoUrl: 'https://example.com/video52' },
      { title: 'Deployment Strategies', videoUrl: 'https://example.com/video53' },
    ],
  },
  {
    title: 'Python for Data Analysis',
    description: 'Master Python for data analysis. Learn pandas, numpy, matplotlib, and seaborn for comprehensive data manipulation.',
    instructor: 'Dr. Robert Kim',
    price: 109,
    category: 'Data Science',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4a18d73?w=800',
    lessons: [
      { title: 'Python Fundamentals Review', videoUrl: 'https://example.com/video54' },
      { title: 'Working with Pandas', videoUrl: 'https://example.com/video55' },
      { title: 'Data Cleaning Techniques', videoUrl: 'https://example.com/video56' },
      { title: 'Data Visualization with Matplotlib', videoUrl: 'https://example.com/video57' },
      { title: 'Statistical Analysis', videoUrl: 'https://example.com/video58' },
    ],
  },
  {
    title: 'Graphic Design Essentials',
    description: 'Learn the fundamentals of graphic design including typography, color theory, layout, and branding.',
    instructor: 'Sophie Brown',
    price: 79,
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    lessons: [
      { title: 'Design Principles', videoUrl: 'https://example.com/video59' },
      { title: 'Typography Fundamentals', videoUrl: 'https://example.com/video60' },
      { title: 'Color Theory and Application', videoUrl: 'https://example.com/video61' },
      { title: 'Layout and Composition', videoUrl: 'https://example.com/video62' },
      { title: 'Branding Basics', videoUrl: 'https://example.com/video63' },
    ],
  },
  {
    title: 'Social Media Marketing Mastery',
    description: 'Master social media marketing across all major platforms. Learn content creation, engagement strategies, and analytics.',
    instructor: 'Maria Garcia',
    price: 89,
    category: 'Marketing',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
    lessons: [
      { title: 'Platform Overview', videoUrl: 'https://example.com/video64' },
      { title: 'Content Strategy', videoUrl: 'https://example.com/video65' },
      { title: 'Engagement Techniques', videoUrl: 'https://example.com/video66' },
      { title: 'Paid Advertising', videoUrl: 'https://example.com/video67' },
      { title: 'Analytics and ROI', videoUrl: 'https://example.com/video68' },
    ],
  },
];

const seedCourses = async () => {
  try {
    await connectDB();
    await Course.deleteMany({});
    await Course.insertMany(courses);
    console.log('✅ Courses seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding courses:', error);
    process.exit(1);
  }
};

seedCourses();
