const express = require('express');
const router = express.Router();
const { createTask, getTasks, evaluateSubmission, getTaskById } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');
const { exec } = require('child_process');

router.post('/', authMiddleware, createTask);
router.get('/', authMiddleware, getTasks);
router.post('/evaluate', authMiddleware, evaluateSubmission);
router.get('/:id', authMiddleware, getTaskById); // New route to fetch by ID

router.post('/evaluate', (req, res) => {
  const { code, taskId } = req.body;

  const command = `python evaluate.py ${JSON.stringify(code)}`;
  
  exec(command, (error, stdout) => {
    if (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
    try {
      const result = JSON.parse(stdout);
      res.json(result);
    } catch (parseError) {
      res.status(500).json({ success: false, error: 'Error parsing evaluation result' });
    }
  });
});

module.exports = router;