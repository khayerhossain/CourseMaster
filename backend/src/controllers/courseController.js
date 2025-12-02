const Course = require('../models/Course');

// Get all courses
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single course
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create course (temporary open access for testing)
exports.createCourse = async (req, res) => {
  try {
    const { title, description, instructor, price, category, thumbnail, lessons } = req.body;

    if (!title || !description || !instructor || !price || !category) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const course = await Course.create({
      title,
      description,
      instructor,
      price,
      category,
      thumbnail: thumbnail || 'https://via.placeholder.com/400x300',
      lessons: lessons || [],
    });

    res.status(201).json({
      success: true,
      data: course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


