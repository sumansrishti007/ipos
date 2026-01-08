const express = require('express');
const router = express.Router();
const { pool } = require('../db/database');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM profile LIMIT 1');
    res.json(result.rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { name, degree, year, target_role, target_companies, hours_per_day } = req.body;
  
  try {
    const existing = await pool.query('SELECT * FROM profile LIMIT 1');
    
    if (existing.rows.length > 0) {
      const result = await pool.query(
        `UPDATE profile SET 
          name = $1, degree = $2, year = $3, 
          target_role = $4, target_companies = $5, 
          hours_per_day = $6, updated_at = CURRENT_TIMESTAMP
         WHERE id = $7 RETURNING *`,
        [name, degree, year, target_role, target_companies, hours_per_day, existing.rows[0].id]
      );
      res.json(result.rows[0]);
    } else {
      const result = await pool.query(
        `INSERT INTO profile (name, degree, year, target_role, target_companies, hours_per_day)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [name, degree, year, target_role, target_companies, hours_per_day]
      );
      res.json(result.rows[0]);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;