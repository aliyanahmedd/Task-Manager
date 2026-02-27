const express = require('express');
const initializeDatabase = require('./database');

const app = express();
const PORT = 3000;

// 1. THIS MUST BE AT THE TOP - It allows the server to read your JSON data
app.use(express.json());

let db;

// 2. READ ALL TASKS
app.get('/tasks', async (req, res) => {
    const tasks = await db.all('SELECT * FROM tasks');
    res.json(tasks);
});

// 3. CREATE A NEW TASK
app.post('/tasks', async (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required!" });
    }
    await db.run('INSERT INTO tasks (title) VALUES (?)', [title]);
    res.status(201).json({ message: "Task added successfully!" });
});

// 4. UPDATE A TASK (Mark as completed)
app.put('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    await db.run('UPDATE tasks SET completed = 1 WHERE id = ?', [id]);
    res.json({ message: `Task ${id} marked as completed!` });
});

// 5. DELETE A TASK
app.delete('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    await db.run('DELETE FROM tasks WHERE id = ?', [id]);
    res.json({ message: `Task ${id} deleted!` });
});

// 6. START THE ENGINE
async function start() {
    db = await initializeDatabase();
    app.listen(PORT, () => {
        console.log(`🚀 API Live at http://localhost:${PORT}`);
    });
}

start();