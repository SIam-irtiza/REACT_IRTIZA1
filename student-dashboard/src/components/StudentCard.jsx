import { useContext } from "react";
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import { StudentContext } from "../context/StudentContext";

function StudentCard({ student }) {
  const { removeStudent, favorites, toggleFavorite } =
    useContext(StudentContext);

  const isFav = favorites.includes(student.id);

  return (
    <div className="card">
      <h2>{student.name}</h2>

      <StatBadge label="ID" value={student.id} />
      <StatBadge label="Major" value={student.major} />
      <StatBadge label="GPA" value={student.gpa} />

      <div>
        {student.courses.map((course, index) => (
          <CourseTag key={index} name={course} />
        ))}
      </div>

      <button onClick={() => toggleFavorite(student.id)}>
        {isFav ? "Favorite" : "Favorite"}
      </button>

      <button onClick={() => removeStudent(student.id)}>Remove</button>
    </div>
  );
}

StudentCard.propTypes = {
  student: PropTypes.object.isRequired
};

export default StudentCard;