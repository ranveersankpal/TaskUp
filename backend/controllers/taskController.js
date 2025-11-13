const Task = require('../models/Task');
const { exec } = require('child_process');
const path = require('path');

const EVALUATION_SCRIPT_PATH = path.normalize(
  path.join(__dirname, '..', '..', 'evaluation', 'venv', 'evaluate.py')
);

const createTask = async (req, res) => {
  const { title, description } = req.body;
  try {
    const task = new Task({ title, description, author: req.user.id });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('author', 'username');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const evaluateSubmission = async (req, res) => {
  const { code } = req.body;

  // ✅ Always wrap in double quotes to handle spaces in username ("Ranveer Sankpal")
  const command = `python "${EVALUATION_SCRIPT_PATH}" ${JSON.stringify(code)}`;
  console.log("Executing command:", command);

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error("Execution error:", error);
      return res.status(500).send(error.message);
    }
    if (stderr) {
      console.error("Python stderr:", stderr);
      return res.status(500).send(stderr);
    }

    try {
      const result = JSON.parse(stdout);
      res.json(result);
    } catch (parseError) {
      console.error("Error parsing output:", parseError);
      console.log("Raw output:", stdout);
      res.status(500).send("Error parsing evaluation result");
    }
  });
};

module.exports = { createTask, getTasks, getTaskById , evaluateSubmission };