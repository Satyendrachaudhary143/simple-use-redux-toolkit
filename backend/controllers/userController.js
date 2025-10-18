import { User } from "../model/user.model.js";


export const listUsers = async (req, res) => {
try {
const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
res.json(users);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


export const changeRole = async (req, res) => {
try {
const { id } = req.params;
const { role } = req.body; // expected 'user'|'writer'|'admin'
if (!['user', 'writer', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
const user = await User.findById(id);
if (!user) return res.status(404).json({ message: 'User not found' });
user.role = role;
await user.save();
res.json({ message: 'Role updated', user: { id: user._id, name: user.name, email: user.email, role: user.role } });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};