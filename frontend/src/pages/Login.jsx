import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, register } from '../features/auth/authSlice';
import { Navigate } from 'react-router-dom';


export default function Login() {
const dispatch = useDispatch();
const auth = useSelector(s => s.auth);
const [isRegister, setIsRegister] = useState(false);
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');


if (auth.token && auth.user) return <Navigate to="/" replace />;


const handleSubmit = (e) => {
e.preventDefault();
if (isRegister) dispatch(register({ name, email, password }));
else dispatch(login({ email, password }));
};


return (
<div className="max-w-md mx-auto bg-white p-6 shadow">
<h2 className="text-xl mb-4">{isRegister ? 'Register' : 'Login'}</h2>
<form onSubmit={handleSubmit} className="space-y-3">
{isRegister && <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="w-full border p-2" />}
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2" />
<input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full border p-2" />
<div className="flex gap-2">
<button className="px-4 py-2 bg-blue-600 text-white" type="submit">{isRegister ? 'Register' : 'Login'}</button>
<button type="button" className="px-4 py-2 border" onClick={()=>setIsRegister(p=>!p)}>{isRegister ? 'Have account? Login' : 'Create account'}</button>
</div>
</form>
{auth.error && <p className="text-red-600 mt-2">{auth.error}</p>}
</div>
);
}