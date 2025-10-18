import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPost, deletePost } from '../features/posts/postsSlice';

export default function PostDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const post = useSelector(s => s.posts.selected);
  const auth = useSelector(s => s.auth);

  useEffect(() => {
    dispatch(fetchPost(id));
  }, [dispatch, id]);

  if (!post) return <div className="max-w-3xl mx-auto">Loading...</div>;

  // get author id (support both populated object and id string)
  const authorId = post.author?._id || post.author || null;
  const userId = auth.user?.id || auth.user?._id || null;
  const canEdit = !!auth.user && (auth.user.role === 'admin' || String(authorId) === String(userId));

  const handleDelete = async () => {
    if (!confirm('Are you sure to delete this post?')) return;
    try {
      await dispatch(deletePost(post._id)).unwrap();
      navigate('/');
    } catch (err) {
      alert(err.message || 'Delete failed');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <p className="text-sm text-gray-600">By {post.author?.name || post.author}</p>
      <div className="mt-4 whitespace-pre-line">{post.content}</div>

      {canEdit && (
        <div className="mt-4 flex gap-2">
          <Link to={`/posts/${post._id}/edit`} className="px-3 py-1 border">Edit</Link>
          <button onClick={handleDelete} className="px-3 py-1 border text-red-600">Delete</button>
        </div>
      )}
    </div>
  );
}
