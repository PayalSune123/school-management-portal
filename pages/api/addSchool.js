// pages/api/addSchool.js
import nextConnect from 'next-connect';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { query } from '../../lib/db'; // Make sure you have lib/db.js for MySQL connection

// Ensure upload folder exists
const uploadDir = './public/schoolImages';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Multer storage config
const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

// next-connect route
const apiRoute = nextConnect({
  onError(err, req, res) {
    res.status(500).json({ error: err.message });
  },
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  },
});

apiRoute.use(upload.single('image')); // 'image' must match the form field name

apiRoute.post(async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;
    const image = req.file ? '/schoolImages/' + req.file.filename : null;

    await query(
      `INSERT INTO schools (name, address, city, state, contact, image, email_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, address, city, state, contact || null, image, email_id || null]
    );

    res.status(200).json({ message: 'School added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Disable default body parser so multer can handle file upload
export const config = { api: { bodyParser: false } };
export default apiRoute;
