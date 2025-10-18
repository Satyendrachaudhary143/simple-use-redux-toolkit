import { Post } from "../model/post.model.js";


export const listPosts = async (req, res) => {
try {
const { all } = req.query;
if (all === 'true') {
// admin or writer may request all
const posts = await Post.find().populate('author', 'name email role').sort({ createdAt: -1 });
return res.json(posts);
}
const posts = await Post.find({ isPublished: true }).populate('author', 'name').sort({ createdAt: -1 });
res.json(posts);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


export const getPost = async (req, res) => {
try {
const post = await Post.findById(req.params.id).populate('author', 'name');
if (!post) return res.status(404).json({ message: 'Not found' });
if (!post.isPublished && (!req.user || (req.user.role !== 'admin' && String(post.author._id) !== String(req.user._id)))) {
return res.status(403).json({ message: 'Forbidden' });
}
res.json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


export const createPost = async (req, res) => {
try {
const { title, content, isPublished } = req.body;
if (!title || !content) return res.status(400).json({ message: 'Title and content required' });
const post = new Post({ title, content, author: req.user._id, isPublished: !!isPublished });
await post.save();
res.status(201).json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


export const updatePost = async (req, res) => {
try {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Not found' });
// allow if admin or owner
if (String(post.author) !== String(req.user._id) && req.user.role !== 'admin') {
return res.status(403).json({ message: 'Forbidden' });
}
const { title, content, isPublished } = req.body;
if (title) post.title = title;
if (content) post.content = content;
if (typeof isPublished !== 'undefined') post.isPublished = isPublished;
post.updatedAt = new Date();
await post.save();
res.json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


export const deletePost = async (req, res) => {
try {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Not found' });
// only admin or owner
if (String(post.author) !== String(req.user._id) && req.user.role !== 'admin') {
return res.status(403).json({ message: 'Forbidden' });
}
await post.remove();
res.json({ message: 'Deleted' });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};