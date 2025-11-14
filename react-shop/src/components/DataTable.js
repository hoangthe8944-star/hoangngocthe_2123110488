import React from "react";

const DataTable = ({ data, onDetail, onEdit, onDelete }) => {
  return (
    <table border="1" cellPadding="8" width="100%">
      <thead>
        <tr>
          {Object.keys(data[0] || {}).map((key) => (
            <th key={key}>{key}</th>
          ))}
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            {Object.values(item).map((val, i) => (
              <td key={i}>{val}</td>
            ))}
            <td>
              <button onClick={() => onDetail(item)}>Detail</button>{" "}
              <button onClick={() => onEdit(item)}>Edit</button>{" "}
              <button onClick={() => onDelete(item)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;

