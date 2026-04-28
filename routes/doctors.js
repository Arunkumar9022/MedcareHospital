const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @GET /api/doctors - Get all doctors
router.get('/', async (req, res) => {
  try {
    const { department, specialization, search } = req.query;
    let query = {};
    if (department) query.department = { $regex: department, $options: 'i' };
    if (specialization) query.specialization = { $regex: specialization, $options: 'i' };

    const doctors = await Doctor.find(query)
      .populate('user', 'name email phone avatar gender')
      .sort({ rating: -1 });

    let result = doctors;
    if (search) {
      result = doctors.filter(d =>
        d.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
        d.specialization?.toLowerCase().includes(search.toLowerCase())
      );
    }
    res.json({ success: true, count: result.length, doctors: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @GET /api/doctors/:id
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email phone avatar gender');
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
    res.json({ success: true, doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/doctors - Create doctor profile (admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({ success: true, doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @PUT /api/doctors/:id - Update doctor
router.put('/:id', protect, authorize('admin', 'doctor'), async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
    res.json({ success: true, doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @DELETE /api/doctors/:id
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
    res.json({ success: true, message: 'Doctor deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
