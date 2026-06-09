import { useState } from "react";
import axios from "axios";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/students",
      student
    );

    alert("Student Added");

    setStudent({
      name: "",
      email: "",
      course: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
      />

      <button type="submit">
        Add Student
      </button>
    </form>
  );
}

export default StudentForm;