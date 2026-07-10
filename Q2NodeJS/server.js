const express = require('express');
const bodyParser = require('body-parser');
const sql = require('mssql');

const app = express();
const port = 3000;

app.use(bodyParser.json());

const dbConfig = {
  user: 'sa',
  password: '123456',
  server: 'localhost',
  database: 'nodejs_demo',
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

// 1. Create user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;

    let pool = await sql.connect(dbConfig);
    await pool.request()
      .input('name', sql.NVarChar, name)
      .input('email', sql.NVarChar, email)
      .query('INSERT INTO users (name, email) VALUES (@name, @email)');

    res.status(201).json({ message: 'User created' });
  } catch (err) {
    res.status(500).json({ message: 'Error creating user', error: err.message });
  }
});

// 2. Get all users
app.get('/api/users', async (req, res) => {
  try {
    let pool = await sql.connect(dbConfig);
    let result = await pool.request().query('SELECT * FROM users');
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users', error: err.message });
  }
});

// 3. Get user by ID
app.get('/api/users/:id', async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    let pool = await sql.connect(dbConfig);
    let result = await pool.request()
      .input('id', sql.Int, userId)
      .query('SELECT * FROM users WHERE id = @id');

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching user', error: err.message });
  }
});

// 4. Update user by ID
app.put('/api/users/:id', async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const { name, email } = req.body;

    let pool = await sql.connect(dbConfig);
    let result = await pool.request()
      .input('id', sql.Int, userId)
      .input('name', sql.NVarChar, name)
      .input('email', sql.NVarChar, email)
      .query('UPDATE users SET name = @name, email = @email WHERE id = @id');

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User updated' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating user', error: err.message });
  }
});

// 5. Delete user by ID
app.delete('/api/users/:id', async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    let pool = await sql.connect(dbConfig);
    let result = await pool.request()
      .input('id', sql.Int, userId)
      .query('DELETE FROM users WHERE id = @id');

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting user', error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});