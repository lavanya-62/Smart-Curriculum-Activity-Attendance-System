import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [students, setStudents] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [student, setStudent] =
    useState({
      name: "",
      email: "",
      department: "",
      year_of_study: "",
    });

  const [editId, setEditId] =
    useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    axios
      .get(
        "http://localhost:5000/students"
      )
      .then((res) => {
        setStudents(
          res.data
        );
      });
  };

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]:
        e.target.value,
    });
  };

  const saveStudent = () => {
    if (editId) {
      axios
        .put(
          `http://localhost:5000/students/${editId}`,
          student
        )
        .then(() => {
          alert(
            "Student Updated Successfully"
          );

          resetForm();

          loadStudents();
        });
    } else {
      axios
        .post(
          "http://localhost:5000/students",
          student
        )
        .then(() => {
          alert(
            "Student Added Successfully"
          );

          resetForm();

          loadStudents();
        });
    }
  };

  const deleteStudent = (
    id
  ) => {
    axios
      .delete(
        `http://localhost:5000/students/${id}`
      )
      .then(() => {
        alert(
          "Student Deleted Successfully"
        );

        loadStudents();
      });
  };

  const editStudent = (
    s
  ) => {
    setStudent({
      name: s.name,
      email: s.email,
      department:
        s.department,
      year_of_study:
        s.year_of_study,
    });

    setEditId(
      s.student_id
    );
  };

  const resetForm = () => {
    setStudent({
      name: "",
      email: "",
      department: "",
      year_of_study: "",
    });

    setEditId(null);
  };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>Admin Panel</h1>

      <input
        name="name"
        placeholder="Student Name"
        value={student.name}
        onChange={
          handleChange
        }
      />

      <br />
      <br />

      <input
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={
          handleChange
        }
      />

      <br />
      <br />

      <input
        name="department"
        placeholder="Department"
        value={
          student.department
        }
        onChange={
          handleChange
        }
      />

      <br />
      <br />

      <input
        name="year_of_study"
        placeholder="Year"
        value={
          student.year_of_study
        }
        onChange={
          handleChange
        }
      />

      <br />
      <br />

      <button
        onClick={
          saveStudent
        }
      >
        {editId
          ? "Update Student"
          : "Add Student"}
      </button>

      <hr />

      <input
        placeholder="Search Student"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <table
        border="1"
        cellPadding="10"
      >
        <thead>
          <tr>
            <th>ID</th>

            <th>Name</th>

            <th>Email</th>

            <th>
              Department
            </th>

            <th>Year</th>

            <th>
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {students
            .filter((s) =>
              s.name
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )
            )

            .map((s) => (
              <tr
                key={
                  s.student_id
                }
              >
                <td>
                  {
                    s.student_id
                  }
                </td>

                <td>
                  {s.name}
                </td>

                <td>
                  {s.email}
                </td>

                <td>
                  {
                    s.department
                  }
                </td>

                <td>
                  {
                    s.year_of_study
                  }
                </td>

                <td>
                  <button
                    onClick={() =>
                      editStudent(
                        s
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteStudent(
                        s.student_id
                      )
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;