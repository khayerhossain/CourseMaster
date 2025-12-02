import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
          About <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">CourseMaster</span>
        </h1>
        <div className="glass-card p-8 rounded-xl space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed">
            CourseMaster is a leading online learning platform dedicated to providing high-quality education
            to learners worldwide. We believe that everyone deserves access to world-class education.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our mission is to democratize education and make learning accessible, affordable, and engaging
            for everyone, regardless of their location or background.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}


