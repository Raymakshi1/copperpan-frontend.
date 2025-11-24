import React, { useEffect, useState } from "react";

function Tables() {
  const [tables, setTables] = useState([]);
  useEffect(() => {
    fetch("https://copperpan-backend.onrender.com/api/tables")
      .then(res => res.json())
      .then(setTables)
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{padding:30}}>
      <h2>Tables</h2>
      <ul>
        {tables.length === 0 && <li>No tables found.</li>}
        {tables.map(t => (
          <li key={t._id}>
            Table {t.tableNumber} – Seats: {t.seats} – Status: {t.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tables;
