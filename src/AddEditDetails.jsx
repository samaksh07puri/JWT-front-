import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AddEditDetails({ fetchDetails, editing, setEditing }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (editing) {
      setName(editing.name);
      setEmail(editing.email);
      setAge(editing.age || '');
    }
  }, [editing]);

  const handleSubmit = async () => {
    if (editing) {
      await axios.put(
        `http://localhost:5000/api/details/${editing.id}`,
        { name, email, age },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditing(null);
    } else {
      await axios.post(
        'http://localhost:5000/api/details',
        { name, email, age },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }
    setName('');
    setEmail('');
    setAge('');
    fetchDetails();
  };

  return (
    <div className="mb-4">
      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border p-1 mr-2"
      />
      <input
        placeholder="Age"
        value={age}
        onChange={e => setAge(e.target.value)}
        className="border p-1 mr-2"
      />
      <button onClick={handleSubmit} className="bg-blue-500 px-2 text-white">
        {editing ? "Update" : "Add"}
      </button>
    </div>
  );
}
