const pool = require('./db');

async function setup() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS images (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200),
      caption TEXT,
      category VARCHAR(50) NOT NULL,
      url TEXT NOT NULL,
      public_id TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
  console.log('✅ Tables created');
  process.exit(0);
}

setup().catch(err => {
  console.error('❌ Setup error:', err.message);
  process.exit(1);
});
