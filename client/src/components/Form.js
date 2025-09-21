import React, { useEffect, useState } from 'react';
import { api } from '../api';

export default function FormComponent({ states, onSubmit, editing, onCancel }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    state: '',
    city: ''
  });
  const [cities, setCities] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) {
      setForm({
        firstName: editing.firstName,
        lastName: editing.lastName,
        email: editing.email,
        mobile: editing.mobile,
        state: editing.state?._id || editing.state,
        city: editing.city?._id || editing.city
      });
    } else {
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        state: '',
        city: ''
      });
      setCities([]);
    }
  }, [editing]);

  useEffect(() => {
    if (form.state) {
      api.get(`/cities?stateId=${form.state}`).then(res => {
        setCities(res.data);
      }).catch(() => setCities([]));
    } else {
      setCities([]);
      setForm(prev => ({ ...prev, city: '' }));
    }
  }, [form.state]);

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    if (!form.mobile.trim()) e.mobile = 'Required';
    else if (!/^\d{10}$/.test(form.mobile)) e.mobile = 'Mobile must be 10 digits';
    if (!form.state) e.state = 'Required';
    if (!form.city) e.city = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // restrict mobile to digits
    if (name === 'mobile') {
      if (value === '' || /^\d+$/.test(value)) {
        setForm(prev => ({ ...prev, [name]: value.slice(0, 10) }));
      }
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      mobile: form.mobile,
      state: form.state,
      city: form.city
    };
    try {
      await onSubmit(payload, editing ? editing._id : null);
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        state: '',
        city: ''
      });
      setCities([]);
      setErrors({});
    } catch (err) {
      alert(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>{editing ? 'Edit Record' : 'Create Record'}</h2>

      <label>First Name
        <input name="firstName" value={form.firstName} onChange={handleChange} />
        {errors.firstName && <small className="err">{errors.firstName}</small>}
      </label>

      <label>Last Name
        <input name="lastName" value={form.lastName} onChange={handleChange} />
        {errors.lastName && <small className="err">{errors.lastName}</small>}
      </label>

      <label>Email
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <small className="err">{errors.email}</small>}
      </label>

      <label>Mobile
        <input name="mobile" value={form.mobile} onChange={handleChange} maxLength="10" />
        {errors.mobile && <small className="err">{errors.mobile}</small>}
      </label>

      <label>State
        <select name="state" value={form.state} onChange={handleChange}>
          <option value="">-- Select State --</option>
          {states.map(s => <option value={s._id} key={s._id}>{s.name}</option>)}
        </select>
        {errors.state && <small className="err">{errors.state}</small>}
      </label>

      <label>City
        <select name="city" value={form.city} onChange={handleChange}>
          <option value="">-- Select City --</option>
          {cities.map(c => <option value={c._id} key={c._id}>{c.name}</option>)}
        </select>
        {errors.city && <small className="err">{errors.city}</small>}
      </label>

      <div className="buttons">
        <button type="submit">{editing ? 'Update' : 'Save'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
