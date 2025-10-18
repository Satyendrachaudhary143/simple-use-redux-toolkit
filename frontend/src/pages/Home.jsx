import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/posts/postsSlice';
import { Link } from 'react-router-dom';

export default function Home() {
  const dispatch = useDispatch();
  const posts = useSelector(s => s.posts.items);

  useEffect(() => { dispatch(fetchPosts()); }, [dispatch]);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl mb-4">Latest Posts</h1>
      <div className="space-y-4">
        {posts.map(p => (
          <div key={p._id} className="bg-white p-4 shadow">
            <Link to={`/posts/${p._id}`} className="block">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-600">By {p.author?.name || (p.author && (p.author.name || p.author))}</p>
              <p className="mt-2">{(p.content || '').slice(0, 200)}...</p>
            </Link>
          </div>
        ))}
        {posts.length === 0 && <p>No posts yet.</p>}
      </div>
    </div>
  );
}
