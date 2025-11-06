const pool = require('../mysql/pool');
const passwordUtil = require('../utils/password.util');
const jwtUtil = require('../utils/jwt.util');


exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: 'Username and password are required' });

    // Check existing user
    const [existing] = await pool.query('SELECT id FROM Users WHERE username = ?', [username]);
    if (existing.length)
      return res.status(400).json({ error: 'Username already taken' });

    // Hash password and insert
    const hashed = await passwordUtil.hash(password);
    await pool.query('INSERT INTO Users (username, password) VALUES (?, ?)', [username, hashed]);

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (err) {
    console.error('Registration error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};


exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: 'Username and password are required' });

    const [rows] = await pool.query('SELECT id, username, password FROM Users WHERE username = ?', [username]);
    if (!rows.length)
      return res.status(401).json({ error: 'Invalid credentials' });

    const user = rows[0];
    const valid = await passwordUtil.compare(password, user.password);
    if (!valid)
      return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwtUtil.sign({ id: user.id, username: user.username });

    res.json({
      message: 'Login successful!',
      token,
      user: { username: user.username }
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};
