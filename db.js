// db.js
// A tiny, beginner-friendly "database" that stores everything in a JSON file on disk.
// Why not real MySQL? Because free hosting + MySQL setup is fragile and breaks easily.
// This file-based approach behaves like a database (same structure: students, responses, results)
// but needs ZERO installation, ZERO configuration, and works identically on your laptop
// and on the live deployed server. If you outgrow this later, the data shape maps 1:1
// onto SQL tables, so migrating to real MySQL afterward is straightforward.
//
// Scoring model: Felder-Soloman Index of Learning Styles (4 dimensions, 11 questions each).
// "results" stores the 4 raw dimension scores (0-11 each), Total (0-44), Avg (Total/4),
// and the final category (Slow Learner if Avg >= 5, Advanced Learner if Avg < 5) -
// exactly matching the columns in the original PDF's Excel sheet.

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'data', 'database.json');

// Make sure the data folder + file exist before we ever try to read them
function ensureDbFile() {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initialData = {
      students: [],   // { id, name, roll_number, department, semester, created_at }
      responses: [],  // { id, student_id, question_id, answer ('a' or 'b'), dimension, pole }
      results: []     // { id, student_id, active_score, sensing_score, visual_score, sequential_score, total_score, avg_score, learner_category, submission_date }
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
  }
}

function readDb() {
  ensureDbFile();
  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function getNextId(list) {
  if (list.length === 0) return 1;
  return Math.max(...list.map(item => item.id)) + 1;
}

module.exports = {
  // ---------- STUDENTS ----------
  addStudent(name, roll_number, department, semester) {
    const db = readDb();
    const newStudent = {
      id: getNextId(db.students),
      name,
      roll_number,
      department,
      semester,
      created_at: new Date().toISOString()
    };
    db.students.push(newStudent);
    writeDb(db);
    return newStudent;
  },

  getStudentById(id) {
    const db = readDb();
    return db.students.find(s => s.id === Number(id));
  },

  getAllStudents() {
    const db = readDb();
    return db.students;
  },

  // ---------- RESPONSES ----------
  addResponses(student_id, answers) {
    // answers = array of { question_id, answer, dimension, pole }
    const db = readDb();
    answers.forEach(a => {
      db.responses.push({
        id: getNextId(db.responses),
        student_id: Number(student_id),
        question_id: a.question_id,
        answer: a.answer,
        dimension: a.dimension,
        pole: a.pole
      });
    });
    writeDb(db);
  },

  getResponsesByStudent(student_id) {
    const db = readDb();
    return db.responses.filter(r => r.student_id === Number(student_id));
  },

  // ---------- RESULTS ----------
  // dimensionScores = { Active, Sensing, Visual, Sequential } (each 0-11)
  addResult(student_id, dimensionScores, total_score, avg_score, learner_category) {
    const db = readDb();
    const newResult = {
      id: getNextId(db.results),
      student_id: Number(student_id),
      active_score: dimensionScores.Active,
      sensing_score: dimensionScores.Sensing,
      visual_score: dimensionScores.Visual,
      sequential_score: dimensionScores.Sequential,
      total_score,
      avg_score,
      learner_category,
      submission_date: new Date().toISOString()
    };
    db.results.push(newResult);
    writeDb(db);
    return newResult;
  },

  getAllResults() {
    // Join results with student info, similar to a SQL JOIN
    const db = readDb();
    return db.results.map(r => {
      const student = db.students.find(s => s.id === r.student_id);
      return {
        ...r,
        name: student ? student.name : 'Unknown',
        roll_number: student ? student.roll_number : '-',
        department: student ? student.department : '-',
        semester: student ? student.semester : '-'
      };
    }).sort((a, b) => new Date(b.submission_date) - new Date(a.submission_date));
  },

  getResultByStudentId(student_id) {
    const db = readDb();
    return db.results.find(r => r.student_id === Number(student_id));
  },

  deleteStudentRecord(student_id) {
    const db = readDb();
    student_id = Number(student_id);
    db.students = db.students.filter(s => s.id !== student_id);
    db.responses = db.responses.filter(r => r.student_id !== student_id);
    db.results = db.results.filter(r => r.student_id !== student_id);
    writeDb(db);
  }
};
