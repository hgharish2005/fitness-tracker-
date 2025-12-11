const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');
const dbPath = path.join(__dirname, 'data', 'fitness.db');
const db = new sqlite3.Database(dbPath);
async function seed() {
  const pw = 'password123';
  const hash = await bcrypt.hash(pw, 10);
  db.run('INSERT OR IGNORE INTO users (id, name, email, password) VALUES (1, ?, ?, ?)', ['VTU Student', 'student@vtu.edu', hash], function(err) {
    if (err) return console.error(err);
    console.log('Inserted user (email: student@vtu.edu password: password123)');
    db.run('INSERT INTO workouts (user_id, title, description, date, duration_minutes, calories) VALUES (1, ?, ?, ?, ?, ?)', ['Chest Day', 'Bench press and dumbbells', Date.now(), 60, 450]);
    db.run('INSERT INTO workouts (user_id, title, description, date, duration_minutes, calories) VALUES (1, ?, ?, ?, ?, ?)', ['Leg Day', 'Squats and lunges', Date.now()-86400000, 55, 520]);
    console.log('Inserted sample workouts');
    db.close();
  });
}
seed();
