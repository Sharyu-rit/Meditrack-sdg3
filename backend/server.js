 const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to local MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((err) => console.error('MongoDB Connection Error:', err));


// Medication Schema & Model
const medicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dosage: { type: String, required: true },
  schedule: { type: String, default: 'Morning' },
  notes: { type: String, default: '' },
  taken: { type: Boolean, default: false }
});

const Medication = mongoose.model('Medication', medicationSchema);

// 1. READ all medications
app.get('/api/medications', async (req, res) => {
  const meds = await Medication.find();
  res.json(meds);
});

// 2. CREATE a new medication
app.post('/api/medications', async (req, res) => {
  const newMed = new Medication(req.body);
  const savedMed = await newMed.save();
  res.status(201).json(savedMed);
});

// 3. UPDATE taken status
app.put('/api/medications/:id', async (req, res) => {
  const updated = await Medication.findByIdAndUpdate(
    req.params.id,
    { taken: req.body.taken },
    { new: true }
  );
  res.json(updated);
});

// 4. DELETE a medication
app.delete('/api/medications/:id', async (req, res) => {
  await Medication.findByIdAndDelete(req.params.id);
  res.json({ message: 'Medication deleted' });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
