import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally { setLoading(false); }
  };

  useEffect(()=>{ fetchUsers(); }, []);

  const changeRole = async (id, role) => {
    try {
      await api.put(`/users/${id}/role`, { role });
      setUsers(u => u.map(x => x._id === id ? { ...x, role } : x));
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl">Admin Panel — Manage Users</h2>
      {loading ? <p>Loading...</p> : (
        <table className="w-full mt-4 bg-white shadow">
          <thead className="border-b"><tr><th className="p-2">Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} className="border-b">
                <td className="p-2">{u.name}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.role}</td>
                <td className="p-2 flex gap-2">
                  {u.role !== 'writer' && <button onClick={()=>changeRole(u._id, 'writer')} className="px-2 py-1 border">Make Writer</button>}
                  {u.role !== 'admin' && <button onClick={()=>changeRole(u._id, 'admin')} className="px-2 py-1 border">Make Admin</button>}
                  {u.role !== 'user' && <button onClick={()=>changeRole(u._1d, 'user')} onClickCapture={()=>changeRole(u._id,'user')} className="px-2 py-1 border">Demote to User</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
