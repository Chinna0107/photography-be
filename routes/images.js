const router = require('express').Router();
const pool = require('../db');
const { upload, cloudinary } = require('../cloudinary');

// GET /api/images — all images, optional ?category=wedding
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const query = category
      ? 'SELECT * FROM images WHERE category = $1 ORDER BY created_at DESC'
      : 'SELECT * FROM images ORDER BY created_at DESC';
    const result = await pool.query(query, category ? [category] : []);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/images/upload — upload image to cloudinary + save url in db
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    const { title, caption, category } = req.body;
    if (!req.file) return res.status(400).json({ error: 'No image file provided' });

    const url = req.file.path;
    const public_id = req.file.filename;

    const result = await pool.query(
      'INSERT INTO images (title, caption, category, url, public_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title || '', caption || '', category || 'general', url, public_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/images/:id — delete from cloudinary + db
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM images WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Image not found' });

    await cloudinary.uploader.destroy(result.rows[0].public_id);
    await pool.query('DELETE FROM images WHERE id = $1', [req.params.id]);

    res.json({ message: 'Image deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
