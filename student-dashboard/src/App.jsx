import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import { StudentContext } from "./context/StudentContext";

import DashboardHeader from "./components/DashboardHeader";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import StudentCard from "./components/StudentCard";

function App() {
  const { theme } = useContext(ThemeContext);
  const { filteredStudents, loading } = useContext(StudentContext);

  return (
    <div className={theme}>
      <DashboardHeader />

      <div className="container">
        <SearchBar />
        <SortControls />
        <AddStudentForm />

        {loading ? (
          <h2>Loading...</h2>
        ) : (
          <div className="grid">
            {filteredStudents.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;