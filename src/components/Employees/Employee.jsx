
export default function Employee({ emp }) {
  return (
    <div className="employee-card">
      <h3>{emp.firstName} {emp.lastName}</h3>
      <p>ID: {emp.employee}</p>
      <p>Job: {emp.jobId}</p>
      <p>Email: {emp.email}</p>
      <p>Phone: {emp.phoneNumber}</p>
      <p>Salary: ${emp.salary}</p>
      <p>Hired: {emp.hireDate}</p>
      <p>Gender: {emp.gender}</p>
    </div>
  );
}