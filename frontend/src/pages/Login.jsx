import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
	const navigate = useNavigate();
	const { login } = useAuth();
	const [form, setForm] = useState({ email: '', password: '' });
	const [error, setError] = useState('');

	async function onSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			await login(form);
			navigate('/');
		} catch (err) {
			setError(err.response?.data?.message || 'Login failed');
		}
	}

	return (
		<div className="card" style={{ maxWidth: 520, margin: '40px auto' }}>
			<h2 className="page-title">Login</h2>
			{error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
			<form onSubmit={onSubmit} className="vstack">
				<label className="label">Email</label>
				<input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={(e)=>setForm({ ...form, email: e.target.value })} required />
				<label className="label">Password</label>
				<input className="input" type="password" placeholder="••••••••" value={form.password} onChange={(e)=>setForm({ ...form, password: e.target.value })} required />
				<button type="submit" className="btn">Login</button>
			</form>
			<p className="muted" style={{ marginTop:12 }}>No account? <Link to="/signup">Sign up</Link></p>
		</div>
	);
}
