// const express = require('express');
// const multer = require('multer');
// const { exec } = require('child_process');
// const fs = require('fs');
// const path = require('path');
// const router = express.Router();

// const storage = multer.memoryStorage();
// const upload = multer({ storage: storage });

// router.post('/evaluate', upload.single('file'), (req, res) => {
//     console.log('Endpoint hit');
//     const fileBuffer = req.file.buffer;
//     const filePath = path.join(__dirname, '..', 'evaluation', 'tempfile.pdf');

//     fs.writeFileSync(filePath, fileBuffer);

//     exec(`python3 ${path.join(__dirname, '..', 'evaluation', 'score.py')} ${filePath}`, (error, stdout, stderr) => {
//         fs.unlinkSync(filePath);

//         if (error) {
//             console.error(stderr);
//             return res.status(500).json({ error: 'Error in evaluation' });
//         }

//         console.log('Evaluation successful');
//         res.status(200).json({ result: stdout });
//     });
// });

// module.exports = router;

const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/evaluate', upload.single('file'), (req, res) => {
    console.log('Endpoint hit');
    const fileBuffer = req.file.buffer;
    const filePath = path.join(__dirname, '..', 'evaluation', 'tempfile.pdf');

    // Save buffer to a temporary file
    fs.writeFileSync(filePath, fileBuffer);

    // Execute the Python script
    exec(`python3 ${path.join(__dirname, '..', 'evaluation', 'score.py')} ${filePath}`, (error, stdout, stderr) => {
        fs.unlinkSync(filePath);

        if (error) {
            console.error('Error:', stderr);
            return res.status(500).json({ error: 'Error in evaluation' });
        }

        console.log('Script output:', stdout);
        res.status(200).json({ message: 'Evaluation complete' });
    });
});

module.exports = router;