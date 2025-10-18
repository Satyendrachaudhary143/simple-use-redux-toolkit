import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllPosts, createPost, updatePost, deletePost } from '../features/posts/postsSlice';
import { Link } from 'react-router-dom';

export default function WriterPanel() {
  const dispatch = useDispatch();
  const posts = useSelector(s => s.posts.items);
  const auth = useSelector(s => s.auth);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    dispatch(fetchAllPosts());
  }, [dispatch]);

  const handleCreate = async () => {
    if (!title || !content) return alert('Title & content required');
    try {
      await dispatch(createPost({ title, content, isPublished: false })).unwrap();
      setTitle(''); setContent('');
      dispatch(fetchAllPosts());
    } catch (err) {
      alert(err.message || 'Create failed');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl">Writer Panel</h2>
        <Link to="/posts/new" className="px-3 py-1 border bg-green-100">New Post</Link>
      </div>

      <div className="bg-white p-4 shadow">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full border p-2 mb-2" />
        <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Content" className="w-full border p-2 mb-2" rows={6} />
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-green-600 text-white" onClick={handleCreate}>Create Draft</button>
        </div>
      </div>

      <div>
        <h3 className="text-lg">Your Posts / Drafts</h3>
        <div className="space-y-3 mt-3">
          {posts.map(p => {
            const authorId = p.author?._id || p.author || null;
            const isOwner = String(authorId) === String(auth.user?.id || auth.user?._id);
            if (!isOwner && auth.user.role !== 'admin') return null; // show only own posts (or admin sees all)
            return (
              <div key={p._id} className="bg-white p-3 shadow flex justify-between items-start">
                <div>
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-sm">Published: {p.isPublished ? 'Yes' : 'No'}</p>
                </div>
                <div className="flex gap-2">
                  <Link  to={`/posts/${p._id}/edit`} className="px-2 py-1 border">Edit</Link>
                  <button onClick={()=>dispatch(updatePost({ id: p._id, data: { isPublished: !p.isPublished } }))} className="px-2 py-1 border">Toggle Publish</button>
                  <button onClick={()=>dispatch(deletePost(p._id))} className="px-2 py-1 border text-red-600">Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
