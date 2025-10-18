import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createPost, fetchPost, updatePost } from '../features/posts/postsSlice';

export default function PostEditor() {
  const { id } = useParams(); // if present -> edit
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const selected = useSelector(s => s.posts.selected);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublished, setIsPublished] = useState(false);

  useEffect(() => {
    if (id) dispatch(fetchPost(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (id && selected) {
      setTitle(selected.title || '');
      setContent(selected.content || '');
      setIsPublished(!!selected.isPublished);
    }
  }, [id, selected]);

  const handleSave = async () => {
    if (!title || !content) return alert('Title and content required');
    try {
      if (id) {
        await dispatch(updatePost({ id, data: { title, content, isPublished } })).unwrap();
        navigate(`/posts/${id}`);
      } else {
        const res = await dispatch(createPost({ title, content, isPublished })).unwrap();
        navigate(`/posts/${res._id}`);
      }
    } catch (err) {
      alert(err.message || 'Save failed');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow">
      <h2 className="text-xl mb-4">{id ? 'Edit Post' : 'Create Post'}</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="w-full border p-2 mb-2" />
      <textarea value={content} onChange={e => setContent(e.target.value)} rows={10} className="w-full border p-2 mb-2" />
      <div className="flex items-center gap-4 mb-4">
        <label><input type="checkbox" checked={isPublished} onChange={e => setIsPublished(e.target.checked)} /> Publish</label>
      </div>
      <div className="flex gap-2">
        <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white">{id ? 'Update' : 'Create'}</button>
        <button onClick={() => navigate(-1)} className="px-4 py-2 border">Cancel</button>
      </div>
    </div>
  );
}
