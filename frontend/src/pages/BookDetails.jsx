import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function BookDetails() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { user } = useAuth();
	const [book, setBook] = useState(null);
	const [reviews, setReviews] = useState([]);
	const [form, setForm] = useState({ rating: 5, reviewText: '' });
	const [editing, setEditing] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		api.get(`/books/${id}`).then((res) => {
			setBook(res.data.book);
			setReviews(res.data.reviews);
			if (user) {
				const mine = res.data.reviews.find((r) => String(r.userId?._id || r.userId) === String(user.id));
				if (mine) {
					setForm({ rating: mine.rating, reviewText: mine.reviewText || '' });
					setEditing(true);
				}
			}
		});
	}, [id, user]);

	async function saveReview(e) {
		e.preventDefault();
		setError('');
		try {
			await api.post(`/reviews/${id}`, form);
			const r = await api.get(`/reviews/${id}`);
			setReviews(r.data);
			// refresh book to get updated averages
			const b = await api.get(`/books/${id}`);
			setBook(b.data.book);
			setEditing(true);
		} catch (err) {
			setError(err.response?.data?.message || 'Failed');
		}
	}

	async function deleteReview() {
		try {
			await api.delete(`/reviews/${id}`);
			const r = await api.get(`/reviews/${id}`);
			setReviews(r.data);
			const b = await api.get(`/books/${id}`);
			setBook(b.data.book);
			setForm({ rating: 5, reviewText: '' });
			setEditing(false);
		} catch {}
	}

	if (!book) return <p className="muted">Loading...</p>;

	const canEdit = user && String(user.id) === String(book.addedBy);

	return (
		<div className="vstack" style={{ gap: 16 }}>
			<button className="btn ghost" onClick={() => navigate(-1)}>&larr; Back</button>
			<div className="card vstack">
				<h2 className="page-title" style={{ marginBottom: 0 }}>{book.title}</h2>
				<div className="muted">by {book.author} • {book.genre} • {book.year}</div>
				<p style={{ marginTop: 8 }}>{book.description}</p>
				<div className="badge"><span className="star">★</span>{(book.averageRating ?? 0).toFixed ? book.averageRating.toFixed(2) : book.averageRating} ({book.reviewsCount} reviews)</div>
				{canEdit && <div style={{ marginTop: 8 }}><Link to={`/books/${book._id}/edit`} className="btn">Edit Book</Link></div>}
			</div>

			<div className="card">
				<h3 style={{ marginTop: 0 }}>Reviews</h3>
				<ul className="list">
					{reviews.map((r) => (
						<li key={r._id} className="list-item">
							<div><strong>{r.userId?.name || 'User'}</strong> – <span className="star">★</span> {r.rating}</div>
							<div className="muted" style={{ marginTop: 4 }}>{r.reviewText}</div>
						</li>
					))}
				</ul>
			</div>

			{user && (
				<form onSubmit={saveReview} className="card vstack">
					<h3 style={{ marginTop: 0 }}>{editing ? 'Edit Review' : 'Add Review'}</h3>
					{error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
					<label className="label">Rating</label>
					<select className="select" value={form.rating} onChange={(e)=>setForm({ ...form, rating: Number(e.target.value) })}>
						{[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
					</select>
					<label className="label">Review</label>
					<textarea className="textarea" placeholder="Write a review" value={form.reviewText} onChange={(e)=>setForm({ ...form, reviewText: e.target.value })} />
					<div className="hstack" style={{ gap: 8 }}>
						<button type="submit" className="btn">{editing ? 'Update Review' : 'Save Review'}</button>
						{editing && <button type="button" className="btn ghost" onClick={deleteReview}>Delete My Review</button>}
					</div>
				</form>
			)}
		</div>
	);
}
