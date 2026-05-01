const mysql = require('mysql2');

// Database connection
let db = null;

const connectToDatabase = () => {
    if (!db) {
        db = mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'sims'
        });

        db.connect((err) => {
            if (err) {
                console.error('Error connecting to database:', err);
                return;
            }
            console.log('Connected to MySQL database');
        });
    }
    return db;
};

const getDatabase = () => {
    return connectToDatabase();
};

module.exports = { connectToDatabase, getDatabase };