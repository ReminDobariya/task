import { useEffect, useState } from 'react';
import api from '../api/client';
import { Link, useNavigate } from 'react-router-dom';

export default function Profile() {
	const navigate = useNavigate();
	const [tab, setTab] = useState('books');
	const [data, setData] = useState({ books: [], reviews: [] });
	const [name, setName] = useState('');
	const [saving, setSaving] = useState(false);

	async function load() {
		const res = await api.get('/users/me');
		setData(res.data);
		// fetch current user name via /auth/me
		const me = await api.get('/auth/me');
		setName(me.data.user.name);
	}

	useEffect(() => { load(); }, []);

	async function saveProfile() {
		setSaving(true);
		await api.put('/users/me', { name });
		setSaving(false);
	}

	async function deleteBook(id) {
		if (!confirm('Delete this book?')) return;
		await api.delete(`/books/${id}`);
		await load();
	}

	async function deleteReview(bookId) {
		if (!confirm('Delete your review for this book?')) return;
		await api.delete(`/reviews/${bookId}`);
		await load();
	}

	return (
		<div className="vstack" style={{ gap: 16 }}>
			<section className="card" style={{ padding: 24, background: 'linear-gradient(135deg,#6b21a8,#ec4899)', border: 'none' }}>
				<h2 style={{ margin: 0 }}>Your Profile</h2>
				<div className="muted">Books Added: {data.books.length} • Reviews Written: {data.reviews.length}</div>
			</section>

			<div className="card vstack">
				<h3 style={{ margin: 0 }}>Edit Profile</h3>
				<div className="hstack" style={{ gap: 8, flexWrap: 'wrap' }}>
					<input className="input" style={{ flex: 1, minWidth: 220 }} value={name} onChange={(e)=>setName(e.target.value)} />
					<button className="btn" onClick={saveProfile} disabled={saving}>{saving ? 'Saving...' : 'Save Profile'}</button>
				</div>
			</div>

			<div className="hstack" style={{ gap: 8, flexWrap: 'wrap' }}>
				<button className="btn" style={{ background: tab==='books' ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : undefined }} onClick={()=>setTab('books')}>My Books ({data.books.length})</button>
				<button className="btn ghost" style={{ background: tab==='reviews' ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : undefined }} onClick={()=>setTab('reviews')}>My Reviews ({data.reviews.length})</button>
			</div>

			{tab === 'books' ? (
				<div className="vstack" style={{ gap: 12 }}>
					{data.books.length === 0 ? (
						<div className="card vstack" style={{ alignItems:'start' }}>
							<p className="muted">You haven't added any books yet.</p>
							<button className="btn" onClick={() => navigate('/books/new')}>Add your first book</button>
						</div>
					) : (
						<ul className="list card">
							{data.books.map((b)=> (
								<li key={b._id} className="list-item">
									<div className="hstack" style={{ justifyContent:'space-between', gap: 12, flexWrap:'wrap' }}>
										<div>
											<strong>{b.title}</strong>
											<div className="muted">{b.author} • {b.genre} • {b.year}</div>
										</div>
										<div className="hstack">
											<Link className="btn ghost" to={`/books/${b._id}/edit`}>Edit</Link>
											<button className="btn danger" onClick={() => deleteBook(b._id)}>Delete</button>
										</div>
									</div>
								</li>
							))}
						</ul>
					)}
				</div>
			) : (
				<div className="vstack" style={{ gap: 12 }}>
					{data.reviews.length === 0 ? (
						<div className="card"><p className="muted">You haven't written any reviews yet.</p></div>
					) : (
						<ul className="list card">
							{data.reviews.map((r)=> (
								<li key={r._id} className="list-item">
									<div className="hstack" style={{ justifyContent:'space-between', gap: 12, flexWrap:'wrap' }}>
										<div>
											<div><strong>{r.bookId?.title || 'Book'}</strong> – <span className="star">★</span> {r.rating}</div>
											<div className="muted">{r.reviewText}</div>
										</div>
										<div className="hstack">
											<button className="btn ghost" onClick={() => navigate(`/books/${r.bookId?._id || ''}`)}>Edit on book page</button>
											<button className="btn danger" onClick={() => deleteReview(r.bookId?._id)}>Delete</button>
										</div>
									</div>
								</li>
							))}
						</ul>
					)}
				</div>
			)}
		</div>
	);
}
