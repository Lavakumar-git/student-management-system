import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Student Management System</h1>

      <StudentForm />
      <StudentList />
    </div>
  );
}

export default App;