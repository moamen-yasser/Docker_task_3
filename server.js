const express = require('express');
const mongoose = require('mongoose');
const path = require('path'); // مكتبة عشان المسارات

const app = express();

app.use(express.json());
// +++++ السطر الجديد أهو +++++
app.use(express.static('public')); 

const MONGO_URI = 'mongodb://mongo:27017/hp-db';

mongoose.connect(MONGO_URI)
  .then(() => console.log('⚡ Connected to Hogwarts DB!'))
  .catch(err => console.error('❌ DB Connection Error:', err));

const Wizard = mongoose.model('Wizard', new mongoose.Schema({
  name: String,
  house: String,
  spell: String
}));

// ==========================
// CRUD Operations
// ==========================

app.get('/', async (req, res) => {
  // هنا بنقوله لو طلب '/' ولقى إن العميل متصفح مش كود، يرجعله البيانات برضه
  // بس عشان إحنا عاملين static file، هو أوتوماتيك هيشغل index.html لو موجود
  // فاحنا هنسيب الـ Route ده يرجع JSON للداتا، والملف الـ HTML هيتحمل لوحده
  const wizards = await Wizard.find();
  res.json(wizards);
});

app.post('/add', async (req, res) => {
  const newWizard = new Wizard(req.body);
  await newWizard.save();
  res.send(newWizard);
});

app.put('/update/:id', async (req, res) => {
  await Wizard.findByIdAndUpdate(req.params.id, req.body);
  res.send('Updated');
});

app.delete('/delete/:id', async (req, res) => {
  await Wizard.findByIdAndDelete(req.params.id);
  res.send('Deleted');
});

app.listen(3000, () => console.log('🚀 Server running on port 3000'));