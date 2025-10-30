import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import ErrorBanner from "./components/ErrorBanner";
import StudentList from "./components/StudentList";
import AddStudentForm from "./components/AddStudentForm";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Fetch all students using backend URL
  async function fetchAll() {
    setLoadError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/students");
      if (!res.ok) throw new Error("Failed to load students");
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div className="page">
      <header className="topbar">
        <h1>Student Attendance</h1>
      </header>

      <main className="container">
        {loading && <Loader label="Fetching students..." />}
        {!loading && (
          <>
            <ErrorBanner message={loadError} onRetry={fetchAll} />

            <section className="card">
              <div className="card-header">
                <h2>Students</h2>
                <button className="btn btn-outline" onClick={fetchAll}>
                  Refresh
                </button>
              </div>

              {/* Pass refresh function instead of toggle function */}
              <StudentList
                students={students}
                refreshList={fetchAll}
              />
            </section>

            {/* Only refresh after adding new student */}
            <AddStudentForm onSuccessRefresh={fetchAll} />
          </>
        )}
      </main>

      <footer className="footer">
        <small>React SPA • Spring Boot API</small>
      </footer>
    </div>
  );
}
