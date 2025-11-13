const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const resumeRouter = require('./routes/resume');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/task');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));
  

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/resume', resumeRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});