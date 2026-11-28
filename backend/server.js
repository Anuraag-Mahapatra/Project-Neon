const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Initialize in-memory database (resets every time you start the server)
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run("CREATE TABLE files (id INTEGER PRIMARY KEY, filename TEXT, content TEXT, is_hidden BOOLEAN)");
  
  // Energy Grid lore
  db.run("INSERT INTO files (filename, content, is_hidden) VALUES ('turbine_specs.txt', 'Operating parameters for Reactor Core Alpha.', 0)");
  db.run("INSERT INTO files (filename, content, is_hidden) VALUES ('grid_capacity.txt', 'Current load: 94%. Warning: Nearing threshold.', 0)");
  
  // The secret file. Base64 for "EnergyGrid2026" is "RW5lcmd5R3JpZDIwMjY="
 db.run("INSERT INTO files (filename, content, is_hidden) VALUES ('master_key.txt', 'RW5lcmd5R3JpZDIwMjY=', 1)");
});

// STAGE 3: Vulnerable Search Endpoint
app.get('/api/search', (req, res) => {
  const { q } = req.query;
  
  // VULNERABILITY: Directly injecting input into the SQL string.
  // Payload: ' OR 1=1 --
  const query = `SELECT filename, content FROM files WHERE filename = '${q}' AND is_hidden = 0`;
  
  console.log(`Executing: ${query}`);

  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ results: rows });
  });
});

app.listen(5000, () => console.log('NEON Backend running on http://localhost:5000'));