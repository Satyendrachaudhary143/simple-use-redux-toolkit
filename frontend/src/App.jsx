import React, { useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Login from './pages/Login';
import Home from './pages/Home';
import UserDashboard from './pages/UserDashboard';
import WriterPanel from './pages/WriterPanel';
import AdminPanel from './pages/AdminPanel';
import PostDetails from './pages/PostDetails';
import PostEditor from './pages/PostEditor';
import ProtectedRoute from './components/ProtectedRoute';
import RoleRoute from './components/RoleRoute';
import { fetchMe } from './features/auth/authSlice';

export default function App() {
  const dispatch = useDispatch();
  const auth = useSelector(s => s.auth);

  useEffect(() => {
    if (auth.token && !auth.user) dispatch(fetchMe());
  }, [auth.token]);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow p-4 flex justify-between">
        <div className="flex gap-4 items-center">
          <Link to="/">Home</Link>
          {auth.user?.role === 'writer' && <Link to="/writer">Writer</Link>}
          {auth.user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        </div>
        <div>
          {auth.user ? (
            <div className="flex items-center gap-2">
              <span>{auth.user.name} ({auth.user.role})</span>
              <button
                className="px-2 py-1 border"
                onClick={() => dispatch({ type: 'auth/logout' })}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </nav>

      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          <Route path="/posts/:id" element={<PostDetails />} />

          <Route path="/posts/:id/edit" element={
            <ProtectedRoute>
              <RoleRoute allowed={['writer','admin']}>
                <PostEditor />
              </RoleRoute>
            </ProtectedRoute>
          } />

          <Route path="/posts/new" element={
            <ProtectedRoute>
              <RoleRoute allowed={['writer','admin']}>
                <PostEditor />
              </RoleRoute>
            </ProtectedRoute>
          } />

          <Route path="/user" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />

          <Route path="/writer" element={
            <ProtectedRoute>
              <RoleRoute allowed={['writer','admin']}>
                <WriterPanel />
              </RoleRoute>
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute>
              <RoleRoute allowed={['admin']}>
                <AdminPanel />
              </RoleRoute>
            </ProtectedRoute>
          } />
        </Routes>
      </main>
    </div>
  );
}
