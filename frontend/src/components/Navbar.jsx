import { Link } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
	const { mode, toggle } = useTheme();
	const { user, logout } = useAuth();

	return (
		<nav className="header container" style={{ gap: 12, flexWrap:'wrap' }}>
			<div className="hstack" style={{ gap: 10 }}>
				<div className="btn" style={{ borderRadius: 10, padding: '8px 10px', background: 'linear-gradient(135deg,#a855f7,#ec4899)' }}>📘</div>
				<Link to="/" style={{ fontWeight: 700 }}>BookVerse</Link>
				<Link to="/" className="btn ghost">Discover</Link>
			</div>
			<div className="spacer" />
			<div className="hstack" style={{ gap: 8, flexWrap:'wrap' }}>
				<Link to="/books/new" className="btn" style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)' }}>+ Add Book</Link>
				<button className="btn ghost" onClick={toggle} title="Toggle theme">{mode === 'dark' ? '🌙' : '☀️'}</button>
				{user ? (
					<div className="hstack" style={{ gap: 8 }}>
						<Link to="/profile" className="btn ghost">{user.name}</Link>
						<button className="btn ghost" onClick={logout}>Logout</button>
					</div>
				) : (
					<div className="hstack" style={{ gap: 8 }}>
						<Link to="/login" className="btn ghost">Login</Link>
						<Link to="/signup" className="btn">Sign up</Link>
					</div>
				)}
			</div>
		</nav>
	);
}
