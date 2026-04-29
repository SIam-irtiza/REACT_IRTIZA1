import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { StudentContext } from "../context/StudentContext";

function DashboardHeader() {
  const { toggleTheme } = useContext(ThemeContext);
  const { favorites } = useContext(StudentContext);

  return (
    <header className="header">
      <h1>Student Dashboard</h1>
      <p>Manage Student Information</p>
      <p>Favorites: {favorites.length}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
}

export default DashboardHeader;