import React, { useState, useEffect } from "react";

function AddEmployee() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = { name, email, age };

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = newStudent;
      setStudents(updated);
      alert("Student updated successfully ");
      setEditIndex(null);
    } else {
      setStudents([...students, newStudent]);
      alert("Student added successfully ");
    }

    setName("");
    setEmail("");
    setAge("");
    setShowForm(false);
  };

  const handleEdit = (index) => {
    setName(students[index].name);
    setEmail(students[index].email);
    setAge(students[index].age);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      const updated = students.filter((_, i) => i !== index);
      setStudents(updated);
      alert("Student deleted successfully ");
    }
  };

  const handleCancel = () => {
    setName("");
    setEmail("");
    setAge("");
    setEditIndex(null);
    setShowForm(false);
  };

  // Download row as Excel (CSV)
  const downloadExcel = (student) => {
    const csvContent =
      "Name,Email,Age\n" +
      `${student.name},${student.email},${student.age}`;

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute("download", `${student.name}.csv`);
    link.click();
  };

  return (
    <div
      className="container-fluid"
      style={{
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h2 className="text-dark">Student Management</h2>

      <div className="mb-3">
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(true);
            setEditIndex(null);
            setName("");
            setEmail("");
            setAge("");
          }}
        >
          + Add Student
        </button>
      </div>

      {showForm && (
        <div className="card shadow p-4 mb-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Student Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-4">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-4">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="col-md-3 d-flex gap-2 mt-4">
              <button className="btn btn-success w-100">
                {editIndex !== null ? "Update" : "Save"}
              </button>

              <button
                type="button"
                className="btn btn-secondary w-100"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-responsive shadow p-3 mb-5 bg-body-tertiary rounded">
        <table className="table table-bordered table-striped table-hover text-center align-middle">
          <thead className="table-info">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th width="250">Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => downloadExcel(student)}
                  >
                    Excel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AddEmployee;