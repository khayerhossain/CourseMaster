const express = require('express');
const router = express.Router();
const { getCourses, getCourse, createCourse } = require('../controllers/courseController');

router.get('/', getCourses);
router.get('/:id', getCourse);
router.post('/', createCourse);

module.exports = router;


