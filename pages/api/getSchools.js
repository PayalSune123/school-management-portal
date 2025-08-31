// pages/api/getSchools.js
import { query } from '../../lib/db';

export default async function handler(req, res) {
  try {
    const rows = await query('SELECT id, name, address, city, image FROM schools ORDER BY id DESC');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
