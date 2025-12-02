const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  videoUrl: {
    type: String,
    required: true,
  },
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a course title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a course description'],
  },
  instructor: {
    type: String,
    required: [true, 'Please provide an instructor name'],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: 0,
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    trim: true,
  },
  thumbnail: {
    type: String,
    default: 'https://via.placeholder.com/400x300',
  },
  lessons: [lessonSchema],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Course', courseSchema);


