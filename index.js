const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: '*' }));
app.use(express.json());

app.use('/api/images', require('./routes/images'));
app.use('/api/admin', require('./routes/admin'));

app.get('/', (req, res) => res.json({ message: '📷 Photography API is running' }));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
