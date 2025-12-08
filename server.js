const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const MONGO_URI = 'mongodb://mongo:27017/wednesday-db';

mongoose.connect(MONGO_URI)
    .then(() => console.log('🕷️ Connected to Nevermore DB!'))
    .catch(err => console.error('❌ DB Connection Error:', err));


const Student = mongoose.model('Student', new mongoose.Schema({
    name: String,
    ability: String,
    dorm: String
}));

app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.post('/add', async (req, res) => {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.json(newStudent);
});

app.delete('/delete/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Expelled!' });
});

app.listen(3000, () => console.log('🎻 Server playing cello on port 3000'));