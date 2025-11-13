const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose(); // Import sqlite
const bcrypt = require('bcrypt'); // Import bcrypt
const app = express();
const port = 3000;
const saltRounds = 10; // For password hashing

// --- Database Setup ---
// This creates a new database file named 'acxiom.db'
const db = new sqlite3.Database('./acxiom.db', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        // Create the users table if it doesn't exist
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            membership_plan INTEGER,
            role TEXT NOT NULL
        )`, (err) => {
            if (err) {
                // This line has been fixed (added quotes)
                console.error("Error creating table", err);
            }
        });
    }
});

// --- Middleware ---
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// --- Routes ---

// Homepage route - serves login.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Login POST route - NOW CHECKS THE DATABASE
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    // 1. Find the user by email
    db.get('SELECT * FROM users WHERE email = ?', [email.toLowerCase()], (err, user) => {
        if (err) {
            return res.json({ success: false, message: 'Server error' });
        }
        if (!user) {
            return res.json({ success: false, message: 'Invalid email or password' });
        }

        // 2. Compare the hashed password
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) {
                return res.json({ success: false, message: 'Server error' });
            }
            if (isMatch) {
                // 3. Success! Send back the user's role
                console.log('Login success:', user.email, 'Role:', user.role);
                res.json({ success: true, role: user.role });
            } else {
                // 4. Bad password
                res.json({ success: false, message: 'Invalid email or password' });
            }
        });
    });
});

// Register POST route - NOW SAVES TO THE DATABASE
app.post('/register', (req, res) => {
    
    // --- THIS IS THE UPDATED CODE ---
    // It now correctly gets the new password field from the form
    const { name, email, membership, password } = req.body;
    // --- END OF UPDATE ---

    // 1. Hash the password
    bcrypt.hash(password, saltRounds, (err, hash) => {
        if (err) {
            return res.json({ success: false, message: 'Server error' });
        }

        // 2. Set the user's role (default to 'user')
        // Let's make the admin user special
        const role = email.toLowerCase() === 'admin@test.com' ? 'admin' : 'user';

        // 3. Save the new user to the database
        const sql = 'INSERT INTO users (name, email, password, membership_plan, role) VALUES (?, ?, ?, ?, ?)';
        const params = [name, email.toLowerCase(), hash, membership, role];

        db.run(sql, params, function(err) {
            if (err) {
                // This will fail if the email is already taken (UNIQUE constraint)
                console.error('Registration error:', err.message);
                return res.json({ success: false, message: 'Email already in use' });
            }
            console.log('New user registered:', email);
            res.json({ success: true, message: 'Membership created successfully!' });
        });
    });
});


// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});