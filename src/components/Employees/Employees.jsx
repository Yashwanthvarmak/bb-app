import { useState, useMemo } from "react";
import { EmployeeData, departments } from "./Employee.js";
import Employee from "./Employee.jsx";
import "./Employee.css";



export default function Employees() {
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedGender, setSelectedGender] = useState("");

  const handleDeptChange = (evt) => {
    setSelectedDept(evt.target.value);
    setSelectedGender(""); 
  };

  const filtered = useMemo(() => {
    let result = EmployeeData;
    if (selectedDept) result = result.filter((evt) => evt.departmentId === Number(selectedDept));
    if (selectedGender) result = result.filter((evt) => evt.gender === selectedGender);
    return result;
  }, [selectedDept, selectedGender]);

  return (
    <div className="employees-page">
      <div className="filters">
        <select value={selectedDept} onChange={handleDeptChange}>
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d.departmentId} value={d.departmentId}>
              {d.departmentName}
            </option>
          ))}
        </select>

        <select
          value={selectedGender}
          onChange={(evt) => setSelectedGender(evt.target.value)}
          disabled={!selectedDept}
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      <div className="employee-grid">
        {filtered.map((emp) => (
          <Employee key={emp.employee} emp={emp} />
        ))}
      </div>
    </div>
  );
}