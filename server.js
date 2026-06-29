// server.js
// Main application server for the Student Learning Identification System.
// Built with Express (instead of PHP) so it can be deployed for free in minutes
// while keeping the exact same modules you asked for: Student form -> Questionnaire ->
// Scoring -> Result -> Admin Dashboard with Chart.js graphs.
//
// SCORING MODEL: this implements the actual instrument from your PDF (the Felder-Soloman
// Index of Learning Styles): 44 paired-choice (a/b) questions across 4 dimensions
// (Active/Reflective, Sensing/Intuitive, Visual/Verbal, Sequential/Global), 11 questions
// each. Each dimension score = how many "a" answers the student gave in that dimension
// (0-11). Total = sum of the 4 dimension scores (0-44). Avg = Total / 4.
// Final classification (exactly as shown on pages 11-12 of your PDF):
//   Avg >= 5  -> Slow Learner
//   Avg <  5  -> Advanced Learner
//
// ADMIN ACCESS: the /admin dashboard is now behind a faculty-only login. Students can
// only reach the Home page, the details form, and the questionnaire - they cannot view
// or reach the dashboard at all without the faculty password.

const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const db = require('./db');
const questions = require('./questions');
const XLSX = require('xlsx');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- FACULTY LOGIN PASSWORD ----------
// Change this any time by setting an environment variable named FACULTY_PASSWORD,
// or just edit the fallback value below directly.
const FACULTY_PASSWORD = process.env.FACULTY_PASSWORD || 'feat@dmiher2026';

// ---------- VIEW ENGINE ----------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ---------- MIDDLEWARE ----------
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'feat-dmiher-learning-style-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 4 } // 4 hour login session
}));

// Middleware: only allow through if faculty is logged in; otherwise redirect to login
function requireFaculty(req, res, next) {
  if (req.session && req.session.isFaculty) {
    return next();
  }
  return res.redirect('/admin/login');
}

// =====================================================
// SCORING LOGIC (Felder-Soloman ILS model)
// =====================================================
const DIMENSIONS = ['Active-Reflective', 'Sensing-Intuitive', 'Visual-Verbal', 'Sequential-Global'];

// Maps each dimension to its two pole names, for labeling results
const POLE_NAMES = {
  'Active-Reflective': { a: 'Active', b: 'Reflective' },
  'Sensing-Intuitive': { a: 'Sensing', b: 'Intuitive' },
  'Visual-Verbal': { a: 'Visual', b: 'Verbal' },
  'Sequential-Global': { a: 'Sequential', b: 'Global' }
};

// Classification exactly as shown in the PDF's Excel sheet (pages 11-12):
// Avg >= 5 -> Slow Learner ; Avg < 5 -> Advanced Learner
function classifyLearner(avgScore) {
  return avgScore >= 5 ? 'Slow Learner' : 'Advanced Learner';
}

// =====================================================
// ROUTES - HOME (public)
// =====================================================
app.get('/', (req, res) => {
  res.render('index');
});

// =====================================================
// ROUTES - STUDENT DETAILS PAGE (public)
// =====================================================
app.get('/student', (req, res) => {
  res.render('student-details', { error: null });
});

// Handle student details submission -> create student record -> redirect to questionnaire
app.post('/student/start', (req, res) => {
  const { name, roll_number, department, semester } = req.body;

  if (!name || !roll_number || !department || !semester) {
    return res.render('student-details', { error: 'Please fill in all the required fields.' });
  }

  const student = db.addStudent(name.trim(), roll_number.trim(), department, semester);
  res.redirect('/student/questionnaire/' + student.id);
});

// =====================================================
// ROUTES - QUESTIONNAIRE PAGE (public)
// =====================================================
app.get('/student/questionnaire/:studentId', (req, res) => {
  const student = db.getStudentById(req.params.studentId);
  if (!student) return res.redirect('/student');

  res.render('questionnaire', { student, questions, error: null });
});

// Handle questionnaire submission -> calculate score -> store results -> show result page
app.post('/student/submit', (req, res) => {
  const { student_id } = req.body;
  const student = db.getStudentById(student_id);
  if (!student) return res.redirect('/student');

  // Build answers array from form data (q_1, q_2, ... q_44 -- each value is "a" or "b")
  const answers = [];
  const dimensionScores = { Active: 0, Sensing: 0, Visual: 0, Sequential: 0 };

  questions.forEach(q => {
    const fieldName = 'q_' + q.id;
    const answer = req.body[fieldName]; // 'a' or 'b'

    if (answer !== 'a' && answer !== 'b') {
      return; // missing/invalid answer - caught by the check below
    }

    const poles = POLE_NAMES[q.dimension];
    const pole = answer === 'a' ? poles.a : poles.b;

    // Only the "first pole" (a) adds a point to its dimension counter,
    // exactly matching the official ILS scoring key and your PDF's Excel columns.
    if (answer === 'a') {
      dimensionScores[poles.a]++;
    }

    answers.push({ question_id: q.id, answer, dimension: q.dimension, pole });
  });

  // Server-side validation: every question is mandatory
  if (answers.length < questions.length) {
    return res.render('questionnaire', {
      student,
      questions,
      error: `Please answer all ${questions.length} questions before submitting. You answered ${answers.length}.`
    });
  }

  // Save responses to "database"
  db.addResponses(student_id, answers);

  // Calculate Total and Avg, then classify (matches PDF's Excel sheet exactly)
  const totalScore = dimensionScores.Active + dimensionScores.Sensing + dimensionScores.Visual + dimensionScores.Sequential;
  const avgScore = Math.round((totalScore / 4) * 100) / 100; // round to 2 decimals
  const category = classifyLearner(avgScore);

  const result = db.addResult(student_id, dimensionScores, totalScore, avgScore, category);

  res.render('result', { student, result });
});

// =====================================================
// ROUTES - FACULTY LOGIN (public page, protected destination)
// =====================================================
app.get('/admin/login', (req, res) => {
  if (req.session && req.session.isFaculty) {
    return res.redirect('/admin');
  }
  res.render('admin-login', { error: null });
});

app.post('/admin/login', (req, res) => {
  const { password } = req.body;

  if (password === FACULTY_PASSWORD) {
    req.session.isFaculty = true;
    return res.redirect('/admin');
  }

  res.render('admin-login', { error: 'Incorrect password. Please try again.' });
});

app.post('/admin/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
});

// =====================================================
// ROUTES - ADMIN DASHBOARD (faculty-only, protected)
// =====================================================
app.get('/admin', requireFaculty, (req, res) => {
  const results = db.getAllResults();

  // Aggregate counts for Pie/Bar charts (matches PDF's "Slow Learner" / "Advanced Learner" labels)
  const categoryCounts = { 'Slow Learner': 0, 'Advanced Learner': 0 };
  results.forEach(r => {
    if (categoryCounts.hasOwnProperty(r.learner_category)) {
      categoryCounts[r.learner_category]++;
    }
  });

  // Aggregate department-wise counts for stacked bar chart
  const deptCounts = {};
  results.forEach(r => {
    if (!deptCounts[r.department]) {
      deptCounts[r.department] = { 'Slow Learner': 0, 'Advanced Learner': 0 };
    }
    deptCounts[r.department][r.learner_category]++;
  });

  // Average dimension scores across all students, for the 4-dimension bar chart
  // (mirrors the four columns Active/Sensing/Visual/Sequential from the PDF's Excel sheet)
  const dimensionAverages = { Active: 0, Sensing: 0, Visual: 0, Sequential: 0 };
  if (results.length > 0) {
    results.forEach(r => {
      dimensionAverages.Active += r.active_score;
      dimensionAverages.Sensing += r.sensing_score;
      dimensionAverages.Visual += r.visual_score;
      dimensionAverages.Sequential += r.sequential_score;
    });
    Object.keys(dimensionAverages).forEach(k => {
      dimensionAverages[k] = Math.round((dimensionAverages[k] / results.length) * 100) / 100;
    });
  }

  res.render('admin', { results, categoryCounts, deptCounts, dimensionAverages });
});

// =====================================================
// ROUTES - EXCEL DOWNLOAD (faculty-only)
// =====================================================
app.get('/admin/download-excel', requireFaculty, (req, res) => {
  const results = db.getAllResults();

  // Build worksheet rows
  const rows = results.map((r, i) => ({
    '#': i + 1,
    'Name': r.name,
    'Roll Number': r.roll_number,
    'Department': r.department,
    'Semester': r.semester,
    'Active Score': r.active_score,
    'Sensing Score': r.sensing_score,
    'Visual Score': r.visual_score,
    'Sequential Score': r.sequential_score,
    'Total Score': r.total_score,
    'Average Score': r.avg_score,
    'Category': r.learner_category,
    // ILS-style net dimension results
    'Dim 1 (A/R)': r.active_score > (11 - r.active_score)
        ? `Reflective: ${Math.abs(r.active_score - (11 - r.active_score))}`
        : `Active: ${Math.abs(r.active_score - (11 - r.active_score))}`,
    'Dim 2 (S/I)': r.sensing_score > (11 - r.sensing_score)
        ? `Intuitive: ${Math.abs(r.sensing_score - (11 - r.sensing_score))}`
        : `Sensing: ${Math.abs(r.sensing_score - (11 - r.sensing_score))}`,
    'Dim 3 (V/Vb)': r.visual_score > (11 - r.visual_score)
        ? `Verbal: ${Math.abs(r.visual_score - (11 - r.visual_score))}`
        : `Visual: ${Math.abs(r.visual_score - (11 - r.visual_score))}`,
    'Dim 4 (Sq/G)': r.sequential_score > (11 - r.sequential_score)
        ? `Global: ${Math.abs(r.sequential_score - (11 - r.sequential_score))}`
        : `Sequential: ${Math.abs(r.sequential_score - (11 - r.sequential_score))}`,
    'Submitted On': new Date(r.submission_date).toLocaleString()
  }));

  const ws = XLSX.utils.json_to_sheet(rows);

  // Column widths
  ws['!cols'] = [
    { wch: 4 }, { wch: 22 }, { wch: 14 }, { wch: 18 }, { wch: 6 },
    { wch: 13 }, { wch: 14 }, { wch: 13 }, { wch: 17 },
    { wch: 11 }, { wch: 13 }, { wch: 16 },
    { wch: 18 }, { wch: 18 }, { wch: 18 }, { wch: 18 },
    { wch: 22 }
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Results');

  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

  res.setHeader('Content-Disposition', 'attachment; filename="learning-style-results.xlsx"');
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.send(buf);
});

// Delete a student's full record (student + responses + result) - faculty-only
app.post('/admin/delete/:studentId', requireFaculty, (req, res) => {
  db.deleteStudentRecord(req.params.studentId);
  res.redirect('/admin');
});

// =====================================================
// START SERVER
// =====================================================
app.listen(PORT, () => {
  console.log(`Student Learning Identification System running at http://localhost:${PORT}`);
  console.log(`Faculty admin password: ${FACULTY_PASSWORD} (change via FACULTY_PASSWORD env variable)`);
});
