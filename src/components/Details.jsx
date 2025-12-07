import { useState, useEffect } from 'react';
import API from '../api';

export default function Details() {
  const [details, setDetails] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [editId, setEditId] = useState(null);

  const fetchDetails = async () => {
    try {
      const { data } = await API.get('/users/details');
      setDetails(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !age) return alert("Name, email, and age are required");

    try {
      if (editId) {
        await API.put(`/users/details/${editId}`, { name, email, age: parseInt(age) });
        setEditId(null);
      } else {
        await API.post('/users/details', { name, email, age: parseInt(age) });
      }

      setName('');
      setEmail('');
      setAge('');
      fetchDetails();
    } catch (err) {
      console.error("Submit Error:", err);
    }
  };

  const handleEdit = (detail) => {
    setEditId(detail.id);
    setName(detail.name);
    setEmail(detail.email);
    setAge(detail.age);
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/users/details/${id}`);
      fetchDetails();
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <input
          placeholder="Age"
          value={age}
          onChange={e => setAge(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <button type="submit" className="bg-green-500 text-white p-2 w-full">
          {editId ? 'Update' : 'Add'}
        </button>
      </form>

      <ul>
        {details.map(d => (
          <li key={d.id} className="border p-2 mb-2 flex justify-between">
            <span>{d.name} - {d.email} - {d.age}</span>
            <span>
              <button onClick={() => handleEdit(d)} className="bg-yellow-400 p-1 mr-2">Edit</button>
              <button onClick={() => handleDelete(d.id)} className="bg-red-500 p-1">Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
