import StudentRow from "./StudentRow";

export default function StudentList({ students, refreshList }) {
  if (!students?.length) {
    return <div className="empty">No students yet. Add one below.</div>;
  }

  return (
    <div className="table" role="table" aria-label="Students">
      <div className="row header" role="row">
        <div className="cell head" role="columnheader">Name</div>
        <div className="cell head" role="columnheader">Status</div>
        <div className="cell head" role="columnheader">Action</div>
      </div>

      {students.map(s => (
        <StudentRow
          key={s.id}
          student={s}
          refreshList={refreshList} 
        />
      ))}
    </div>
  );
}
