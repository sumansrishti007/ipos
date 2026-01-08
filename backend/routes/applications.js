const express = require('express');
const router = express.Router();
const { pool } = require('../db/database');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM applications ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/stats/summary', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN status = 'applied' THEN 1 END) as applied,
        COUNT(CASE WHEN status = 'interview' THEN 1 END) as interview,
        COUNT(CASE WHEN status = 'rejected' THEN 1 END) as rejected,
        COUNT(CASE WHEN status = 'offer' THEN 1 END) as offer,
        COUNT(CASE WHEN status = 'ghosted' THEN 1 END) as ghosted
      FROM applications
    `);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM applications WHERE id = $1', [req.params.id]);
    res.json(result.rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { company, role, status, applied_date, deadline, job_link, notes, follow_up_date } = req.body;
  
  try {
    const result = await pool.query(
      `INSERT INTO applications 
        (company, role, status, applied_date, deadline, job_link, notes, follow_up_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [company, role, status || 'applied', applied_date, deadline, job_link, notes, follow_up_date]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const { company, role, status, applied_date, deadline, job_link, notes, follow_up_date } = req.body;
  
  try {
    const result = await pool.query(
      `UPDATE applications SET 
        company = $1, role = $2, status = $3, applied_date = $4,
        deadline = $5, job_link = $6, notes = $7, follow_up_date = $8,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = $9 RETURNING *`,
      [company, role, status, applied_date, deadline, job_link, notes, follow_up_date, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM applications WHERE id = $1', [req.params.id]);
    res.json({ message: 'Application deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;