const express = require("express");
const router = express.Router();
const getConnection = require("../db");

router.get("/", async (req, res) => {
  try {
    const connection = await getConnection();

    const result = await connection.execute(
      "SELECT * FROM students"
    );

    await connection.close();

    res.json(result.rows);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


router.post("/", async (req, res) => {

  const { name, email, course } = req.body;

  try {

    const connection = await getConnection();

    await connection.execute(
      `INSERT INTO students
       VALUES (
         student_seq.NEXTVAL,
         :name,
         :email,
         :course
       )`,
      {
        name,
        email,
        course
      },
      { autoCommit: true }
    );

    await connection.close();

    res.send("Student Added");

  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.delete("/:id", async (req, res) => {

  try {

    const connection = await getConnection();

    await connection.execute(
      "DELETE FROM students WHERE id=:id",
      { id: req.params.id },
      { autoCommit: true }
    );

    await connection.close();

    res.send("Student Deleted");

  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;