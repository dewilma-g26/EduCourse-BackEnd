const express = require('express');
const app = express();
app.use(express.json());

const db = require('./db');

const courseService = require('./services/courseService');

app.get('/', (req, res) => {
  res.send("API EduCourse berjalan!");
});

app.get('/course', async (req, res) => {
  try {
    const data = await courseService.getAllCourses();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  }
});

app.get('/course/:id', async (req, res) => {
  try {
    const data = await courseService.getCourseById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Course not found' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  }
});

app.post('/course', async (req, res) => {
  try {
    const result = await courseService.addCourse(req.body);
    res.status(201).json({ message: "Course berhasil ditambahkan", insertId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  }
});

app.patch('/course/:id', async (req, res) => {
  try {
    const result = await courseService.updateCourse(req.params.id, req.body);
    res.json({ message: "Course berhasil diupdate", affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  }
});

app.delete('/course/:id', async (req, res) => {
  try {
    const result = await courseService.deleteCourse(req.params.id);
    res.json({ message: "Course berhasil dihapus", affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});