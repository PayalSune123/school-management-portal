// pages/api/testDB.js
import { query } from '../../lib/db';

export default async function handler(req, res) {
  try {
    const r = await query('SELECT 1+1 AS result');
    res.status(200).json({ ok: true, result: r[0].result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
