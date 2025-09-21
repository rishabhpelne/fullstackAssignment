import React from 'react';

export default function TableComponent({ people, onEdit, onDelete }) {
  return (
    <div>
      <h2>Records</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Mobile</th><th>State</th><th>City</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {people.length === 0 && <tr><td colSpan="6">No records</td></tr>}
          {people.map(p => (
            <tr key={p._id}>
              <td>{p.firstName} {p.lastName}</td>
              <td>{p.email}</td>
              <td>{p.mobile}</td>
              <td>{p.state?.name}</td>
              <td>{p.city?.name}</td>
              <td>
                <button onClick={() => onEdit(p)}>Edit</button>
                <button onClick={() => onDelete(p._id)} className="danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
