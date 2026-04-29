import { createContext, useEffect, useState } from "react";

export const StudentContext = createContext();

export function StudentProvider({ children }) {
 
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [favorites, setFavorites] = useState([]);

  
  useEffect(() => {
    setTimeout(() => {
      const saved = JSON.parse(localStorage.getItem("students"));
      
      
      if (!saved || saved.length === 0) {
        setStudents([
          { id: "101", name: "Siam", major: "CSE", gpa: 3.8, courses: ["React", "Java"] },
          { id: "102", name: "saif", major: "EEE", gpa: 3.6, courses: ["Math", "Physics"] },
          { id: "103", name: "niloy", major: "BBA", gpa: 3.4, courses: ["Finance", "Marketing"] },
          { id: "104", name: "Tuser", major: "CSE", gpa: 3.5, courses: ["C++", "DBMS"] }
        ]);
      }
      setLoading(false);
    }, 1500);
  }, []);

 
  useEffect(() => {
    
    if (students.length > 0) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students]);

  
  let filteredStudents = [...students].filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.major.toLowerCase().includes(query.toLowerCase())
  );

  if (sort === "name") filteredStudents.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "gpa") filteredStudents.sort((a, b) => b.gpa - a.gpa);

 
  useEffect(() => {
    document.title = `Dashboard - ${filteredStudents.length} Students`;
  }, [filteredStudents.length]);

  
  const addStudent = (student) => setStudents([...students, student]);

  const removeStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
    
    if (updatedStudents.length === 0) {
      localStorage.removeItem("students");
    }
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        filteredStudents,
        query,
        setQuery,
        sort,
        setSort,
        addStudent,
        removeStudent,
        loading,
        favorites,
        toggleFavorite
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}