import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
	const navigate = useNavigate();
	const { register } = useAuth();
	const [form, setForm] = useState({ name: '', email: '', password: '' });
	const [error, setError] = useState('');

	async function onSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			await register(form);
			navigate('/');
		} catch (err) {
			setError(err.response?.data?.message || 'Registration failed');
		}
	}

	return (
		<div className="card" style={{ maxWidth: 520, margin: '40px auto' }}>
			<h2 className="page-title">Sign Up</h2>
			{error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
			<form onSubmit={onSubmit} className="vstack">
				<label className="label">Name</label>
				<input className="input" placeholder="Your name" value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })} required />
				<label className="label">Email</label>
				<input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={(e)=>setForm({ ...form, email: e.target.value })} required />
				<label className="label">Password</label>
				<input className="input" type="password" placeholder="••••••••" value={form.password} onChange={(e)=>setForm({ ...form, password: e.target.value })} required />
				<button type="submit" className="btn">Create account</button>
			</form>
			<p className="muted" style={{ marginTop:12 }}>Already have an account? <Link to="/login">Login</Link></p>
		</div>
	);
}
