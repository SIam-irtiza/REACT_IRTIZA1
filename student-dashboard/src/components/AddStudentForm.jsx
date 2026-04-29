import { useContext, useState, useEffect } from "react";
import { StudentContext } from "../context/StudentContext";

function AddStudentForm() {
  const { addStudent, students } = useContext(StudentContext);

  const [form, setForm] = useState({
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name required";

    if (!form.id.trim()) newErrors.id = "ID required";
    else if (isNaN(form.id)) newErrors.id = "ID must be numeric";
    else if (students.find((s) => s.id === form.id))
      newErrors.id = "ID must be unique";

    if (!form.major.trim()) newErrors.major = "Major required";

    if (form.gpa === "") newErrors.gpa = "GPA required";
    else if (form.gpa < 0 || form.gpa > 4)
      newErrors.gpa = "GPA must be 0 to 4";

    return newErrors;
  };

  const submit = (e) => {
    e.preventDefault();

    const result = validate();
    setErrors(result);

    if (Object.keys(result).length === 0) {
      addStudent({
        id: form.id,
        name: form.name,
        major: form.major,
        gpa: parseFloat(form.gpa),
        courses: form.courses.split(",")
      });

      setSuccess("Student Added Successfully");

      setForm({
        name: "",
        id: "",
        major: "",
        gpa: "",
        courses: ""
      });
    }
  };

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  return (
    <form onSubmit={submit} className="form">
      <h3>Add Student</h3>

      <input
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <small>{errors.name}</small>

      <input
        placeholder="Student ID"
        value={form.id}
        onChange={(e) => setForm({ ...form, id: e.target.value })}
      />
      <small>{errors.id}</small>

      <input
        placeholder="Major"
        value={form.major}
        onChange={(e) => setForm({ ...form, major: e.target.value })}
      />
      <small>{errors.major}</small>

      <input
        placeholder="GPA"
        value={form.gpa}
        onChange={(e) => setForm({ ...form, gpa: e.target.value })}
      />
      <small>{errors.gpa}</small>

      <input
        placeholder="Courses comma separated"
        value={form.courses}
        onChange={(e) => setForm({ ...form, courses: e.target.value })}
      />

      <button>Add Student</button>

      {success && <div className="success">{success}</div>}
    </form>
  );
}

export default AddStudentForm;