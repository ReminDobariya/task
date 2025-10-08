import { Link } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
	const { mode, toggle } = useTheme();
	const { user, logout } = useAuth();

	return (
		<nav className="header">
			<div className="hstack" style={{ gap: '0.75rem', flexWrap: 'nowrap' }}>
				<div className="logo-btn">📘</div>
				<Link to="/" className="brand">BookVerse</Link>
			</div>
			
			<div className="spacer" />
			
			<div className="hstack" style={{ gap: '0.5rem' }}>
				<Link to="/" className="btn ghost hide-mobile">Discover</Link>
				<Link to="/books/new" className="btn btn-sm">
					<span className="hide-mobile">+ Add Book</span>
					<span className="hide-desktop">+</span>
				</Link>
				<button 
					className="btn ghost btn-sm" 
					onClick={toggle} 
					title="Toggle theme"
					style={{ padding: '0.5rem 0.75rem' }}
				>
					{mode === 'dark' ? '🌙' : '☀️'}
				</button>
				{user ? (
					<>
						<Link to="/profile" className="btn ghost btn-sm hide-mobile">{user.name}</Link>
						<button className="btn ghost btn-sm" onClick={logout}>
							<span className="hide-mobile">Logout</span>
							<span className="hide-desktop">Exit</span>
						</button>
					</>
				) : (
					<>
						<Link to="/login" className="btn ghost btn-sm">Login</Link>
						<Link to="/signup" className="btn btn-sm hide-mobile">Sign up</Link>
					</>
				)}
			</div>
		</nav>
	);
}