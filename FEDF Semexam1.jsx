import React, { useState } from "react";

const EmployeeTable = () => {
  const initialData = [
    { name: "Alice", department: "HR", salary: 50000 },
    { name: "Bob", department: "IT", salary: 60000 },
    { name: "Charlie", department: "Finance", salary: 55000 },
    { name: "David", department: "IT", salary: 65000 },
    { name: "Eve", department: "HR", salary: 52000 },
  ];

  const [data, setData] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const sortBy = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setData(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <table style={{ borderCollapse: "collapse", width: "60%", margin: "20px auto" }}>
      <thead>
        <tr>
          <th onClick={() => sortBy("name")} style={headerStyle}>Name</th>
          <th onClick={() => sortBy("department")} style={headerStyle}>Department</th>
          <th onClick={() => sortBy("salary")} style={headerStyle}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {data.map((emp, index) => (
          <tr
            key={index}
            style={{
              backgroundColor: index % 2 === 0 ? "#f2f2f2" : "#fff",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ddd")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#f2f2f2" : "#fff")
            }
          >
            <td style={cellStyle}>{emp.name}</td>
            <td style={cellStyle}>{emp.department}</td>
            <td style={cellStyle}>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const headerStyle = {
  border: "1px solid #000",
  padding: "8px",
  backgroundColor: "#4CAF50",
  color: "white",
  cursor: "pointer",
};

const cellStyle = {
  border: "1px solid #000",
  padding: "8px",
};

export default EmployeeTable;
