const router = require('express').Router();
require('dotenv').config();

// POST /api/admin/login — static credentials
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    return res.json({ success: true, token: 'admin-static-token', message: 'Login successful' });
  }
  res.status(401).json({ error: 'Invalid credentials' });
});

module.exports = router;
