const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function initializeDatabase() {
    // This opens (or creates) a file called 'database.sqlite'
    const db = await open({
        filename: './database.sqlite',
        driver: sqlite3.Database
    });

    // This creates the 'tasks' table if it doesn't exist
    await db.exec(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            completed INTEGER DEFAULT 0
        )
    `);

    console.log('--- Database is Ready! ---');
    return db;
}

module.exports = initializeDatabase;