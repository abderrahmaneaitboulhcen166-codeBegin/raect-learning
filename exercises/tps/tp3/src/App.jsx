import { useState } from "react";
import AddStudent from "../components/AddStudent";
import StudentInfos from "../components/StudentInfos";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ahmed", age: 20, formation: "Web Development", status: "Active" },
    { id: 2, name: "Sara", age: 22, formation: "Digital Design", status: "Active" },
    { id: 3, name: "Youssef", age: 19, formation: "Web Development", status: "Inactive" },
    { id: 4, name: "Salma", age: 21, formation: "Digital Design", status: "Active" },
    { id: 5, name: "Hamza", age: 23, formation: "Networking", status: "Inactive" },
  ]);

  const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <>
      <AddStudent onAddStudent={handleAddStudent} />
      <StudentInfos students={students} />
    </>
  );
}
