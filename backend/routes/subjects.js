const express = require('express');
const router = express.Router();

// Sample subjects data - in production, this would come from a database
const subjects = [
  {
    id: 'physics',
    name: 'Physics',
    description: 'Study of matter, energy, and their interactions',
    modules: [
      {
        id: 'mechanics',
        title: 'Mechanics',
        description: 'Motion, forces, and energy',
        subtopics: ['Kinematics', 'Dynamics', 'Work & Energy']
      },
      {
        id: 'thermodynamics',
        title: 'Thermodynamics',
        description: 'Heat, work, and energy transfer',
        subtopics: ['Laws of Thermodynamics', 'Heat Engines', 'Entropy']
      }
    ]
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    description: 'Study of matter and its transformations',
    modules: [
      {
        id: 'organic-chemistry',
        title: 'Organic Chemistry',
        description: 'Study of carbon compounds',
        subtopics: ['Hydrocarbons', 'Functional Groups', 'Reactions']
      }
    ]
  }
];

// Get all subjects
router.get('/', (req, res) => {
  res.json(subjects);
});

// Get subject by ID
router.get('/:subjectId', (req, res) => {
  const subject = subjects.find(s => s.id === req.params.subjectId);
  if (!subject) {
    return res.status(404).json({ error: 'Subject not found' });
  }
  res.json(subject);
});

// Get module by subject and module ID
router.get('/:subjectId/modules/:moduleId', (req, res) => {
  const subject = subjects.find(s => s.id === req.params.subjectId);
  if (!subject) {
    return res.status(404).json({ error: 'Subject not found' });
  }

  const module = subject.modules.find(m => m.id === req.params.moduleId);
  if (!module) {
    return res.status(404).json({ error: 'Module not found' });
  }

  res.json(module);
});

module.exports = router;
