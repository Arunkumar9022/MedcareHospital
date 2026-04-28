const express = require('express');
const router = express.Router();

const departments = [
  { id: 1, name: 'Cardiology', icon: '❤️', description: 'Heart and cardiovascular care', doctors: 12, established: 2001 },
  { id: 2, name: 'Neurology', icon: '🧠', description: 'Brain and nervous system', doctors: 8, established: 2003 },
  { id: 3, name: 'Orthopedics', icon: '🦴', description: 'Bones, joints and muscles', doctors: 10, established: 2000 },
  { id: 4, name: 'Pediatrics', icon: '👶', description: 'Children\'s health care', doctors: 15, established: 1999 },
  { id: 5, name: 'Oncology', icon: '🔬', description: 'Cancer diagnosis and treatment', doctors: 9, established: 2005 },
  { id: 6, name: 'Gynecology', icon: '🌸', description: "Women's health services", doctors: 11, established: 2001 },
  { id: 7, name: 'Dermatology', icon: '💊', description: 'Skin, hair and nail care', doctors: 7, established: 2004 },
  { id: 8, name: 'Emergency', icon: '🚨', description: '24/7 emergency services', doctors: 20, established: 1998 },
];

router.get('/', (req, res) => {
  res.json({ success: true, count: departments.length, departments });
});

router.get('/:id', (req, res) => {
  const dept = departments.find(d => d.id === parseInt(req.params.id));
  if (!dept) return res.status(404).json({ success: false, message: 'Department not found' });
  res.json({ success: true, department: dept });
});

module.exports = router;
