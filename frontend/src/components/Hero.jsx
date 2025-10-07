import { useState } from 'react';

export default function Hero({ onSearch }) {
	const [q, setQ] = useState('');
	function submit(e) {
		e.preventDefault();
		onSearch?.(q.trim());
	}
	return (
		<section className="card" style={{ padding: 24, background: 'linear-gradient(135deg,#6b21a8,#ec4899)', border: 'none' }}>
			<h1 style={{ margin: 0, fontSize: 40 }}>Discover Your Next <span style={{ color: '#ffd1ff' }}>Great Read</span></h1>
			<p style={{ opacity: .9 }}>Explore thousands of books, read reviews, and share your thoughts with our community</p>
			<form onSubmit={submit} className="hstack" style={{ gap: 8, marginTop: 12 }}>
				<input className="input" placeholder="Search books by title or author..." value={q} onChange={(e)=>setQ(e.target.value)} />
				<button className="btn" type="submit">Search</button>
			</form>
		</section>
	);
}
