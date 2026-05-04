const express = require("express");
const router = express.Router();
const db = require("../db");


// GET all students
router.get("/", (req, res) => {

  db.query(
    "SELECT * FROM Student",
    (err, results) => {

      if (err)
        return res.status(500).json({
          error: err.message
        });

      res.json(results);

    }
  );

});


// GET single student
router.get("/:id", (req, res) => {

  db.query(
    "SELECT * FROM Student WHERE student_id=?",
    [req.params.id],
    (err, results) => {

      if (err)
        return res.status(500).json({
          error: err.message
        });

      if (results.length === 0)
        return res.status(404).json({
          message: "Student not found"
        });

      res.json(results[0]);

    }
  );

});


// POST
router.post("/", (req, res) => {

  const { name, email, date_of_birth } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required"
    });
  }

  db.query(
    "INSERT INTO Student(name,email,date_of_birth) VALUES(?,?,?)",
    [name, email, date_of_birth],
    (err, result) => {

      if (err)
        return res.status(500).json({
          error: err.message
        });

      res.status(201).json({
        message: "Student created",
        id: result.insertId
      });

    }
  );

});


// PUT
router.put("/:id", (req, res) => {

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email required"
    });
  }

  db.query(
    "UPDATE Student SET name=?, email=? WHERE student_id=?",
    [name, email, req.params.id],
    (err, result) => {

      if (err)
        return res.status(500).json({
          error: err.message
        });

      if (result.affectedRows === 0)
        return res.status(404).json({
          message: "Student not found"
        });

      res.json({
        message: "Student updated"
      });

    }
  );

});


// DELETE
router.delete("/:id", (req, res) => {

  db.query(
    "DELETE FROM Student WHERE student_id=?",
    [req.params.id],
    (err, result) => {

      if (err)
        return res.status(500).json({
          error: err.message
        });

      if (result.affectedRows === 0)
        return res.status(404).json({
          message: "Student not found"
        });

      res.json({
        message: "Student deleted"
      });

    }
  );

});

module.exports = router;