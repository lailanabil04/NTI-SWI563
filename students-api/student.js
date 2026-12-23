const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Laila",
    age: 23,
    major: "Software Engineering",
  },
  {
    id: 2,
    name: "Malak",
    age: 22,
    major: "Computer Science",
  },
];

app.get("/students", (req, res) => {
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.json(student);
});



app.post("/students", (req, res) => {
  const { name, age, major } = req.body;

  if (!name || !age || !major) {
    return res.status(400).json({
      message: "Name, age and major are required",
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    major,
  };

  students.push(newStudent);

  res.status(201).json(newStudent);
});

app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  const { name, age, major } = req.body;

  student.name = name || student.name;
  student.age = age || student.age;
  student.major = major || student.major;

  res.status(200).json(student);
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const studentIndex = students.findIndex(
    (student) => student.id === id
  );

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  students.splice(studentIndex, 1);

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});