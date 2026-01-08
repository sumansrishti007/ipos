const express = require('express');
const router = express.Router();
const { pool } = require('../db/database');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM logs ORDER BY log_date DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/today', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM logs WHERE log_date = CURRENT_DATE');
    res.json(result.rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/streak', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT log_date FROM logs 
      WHERE hours_spent > 0 
      ORDER BY log_date DESC
    `);
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < result.rows.length; i++) {
      const logDate = new Date(result.rows[i].log_date);
      logDate.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - i);
      
      if (logDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }
    
    res.json({ streak });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { hours_spent, tasks_completed, notes, mood } = req.body;
  
  try {
    const existing = await pool.query('SELECT * FROM logs WHERE log_date = CURRENT_DATE');
    
    if (existing.rows.length > 0) {
      const result = await pool.query(
        `UPDATE logs SET 
          hours_spent = $1, tasks_completed = $2, notes = $3, mood = $4
         WHERE id = $5 RETURNING *`,
        [hours_spent, tasks_completed, notes, mood, existing.rows[0].id]
      );
      res.json(result.rows[0]);
    } else {
      const result = await pool.query(
        `INSERT INTO logs (hours_spent, tasks_completed, notes, mood)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [hours_spent, tasks_completed, notes, mood]
      );
      res.json(result.rows[0]);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;