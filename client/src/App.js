import React, { useEffect, useState } from 'react';
import { api } from './api';
import FormComponent from './components/Form';
import TableComponent from './components/Table';

export default function App() {
  const [states, setStates] = useState([]);
  const [people, setPeople] = useState([]);
  const [editing, setEditing] = useState(null);

  const loadStates = async () => {
    const res = await api.get('/states');
    setStates(res.data);
  };

  const loadPeople = async () => {
    const res = await api.get('/people');
    setPeople(res.data);
  };

  useEffect(() => {
    loadStates();
    loadPeople();
  }, []);

  const onCreateOrUpdate = async (payload, id) => {
    if (id) {
      await api.put(`/people/${id}`, payload);
    } else {
      await api.post('/people', payload);
    }
    setEditing(null);
    loadPeople();
  };

  const onEdit = (person) => {
    setEditing(person);
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    await api.delete(`/people/${id}`);
    loadPeople();
  };

  const onCancelEdit = () => setEditing(null);

  return (
    <div className="container">
      <h1>Full Stack Assignment - MERN</h1>
      <div className="layout">
        <div className="form-card">
          <FormComponent
            states={states}
            onSubmit={onCreateOrUpdate}
            editing={editing}
            onCancel={onCancelEdit}
          />
        </div>
        <div className="table-card">
          <TableComponent people={people} onEdit={onEdit} onDelete={onDelete} />
        </div>
      </div>
    </div>
  );
}
