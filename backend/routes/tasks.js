const express = require('express');
const router = express.Router();
const { pool } = require('../db/database');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT t.*, s.name as skill_name 
      FROM tasks t
      LEFT JOIN skills s ON t.skill_id = s.id
      ORDER BY 
        CASE t.priority 
          WHEN 'high' THEN 1 
          WHEN 'medium' THEN 2 
          ELSE 3 
        END,
        t.due_date
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/pending', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT t.*, s.name as skill_name 
      FROM tasks t
      LEFT JOIN skills s ON t.skill_id = s.id
      WHERE t.status = 'pending'
      ORDER BY t.due_date
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { title, description, skill_id, priority, status, due_date } = req.body;
  
  try {
    const result = await pool.query(
      `INSERT INTO tasks (title, description, skill_id, priority, status, due_date)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, description, skill_id, priority || 'medium', status || 'pending', due_date]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const { title, description, skill_id, priority, status, due_date } = req.body;
  
  try {
    const result = await pool.query(
      `UPDATE tasks SET 
        title = $1, description = $2, skill_id = $3,
        priority = $4, status = $5, due_date = $6
       WHERE id = $7 RETURNING *`,
      [title, description, skill_id, priority, status, due_date, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/complete', async (req, res) => {
  try {
    const result = await pool.query(
      "UPDATE tasks SET status = 'completed' WHERE id = $1 RETURNING *",
      [req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM tasks WHERE id = $1', [req.params.id]);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;