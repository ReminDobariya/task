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
			const b = await api.get(`/books/${id}`);
			setBook(b.data.book);
			setEditing(true);
		} catch (err) {
			setError(err.response?.data?.message || 'Failed to save review');
		}
	}

	async function deleteReview() {
		if (!confirm('Are you sure you want to delete your review?')) return;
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

	if (!book) return <div className="loading"><p className="muted">Loading book details...</p></div>;

	const canEdit = user && String(user.id) === String(book.addedBy);
	const avgRating = book.averageRating?.toFixed ? book.averageRating.toFixed(2) : (book.averageRating || 0);

	return (
		<div className="vstack" style={{ gap: '1.5rem' }}>
			<button className="back-btn" onClick={() => navigate(-1)}>
				← Back
			</button>
			
			<div className="card vstack" style={{ gap: '1rem' }}>
				<div className="vstack" style={{ gap: '0.5rem' }}>
					<h1 className="page-title" style={{ marginBottom: 0 }}>{book.title}</h1>
					<div className="muted" style={{ fontSize: '1rem' }}>
						by {book.author} • {book.genre} • {book.year}
					</div>
				</div>
				<p style={{ fontSize: '1rem', lineHeight: '1.6' }}>{book.description}</p>
				<div className="hstack" style={{ gap: '0.75rem', flexWrap: 'wrap' }}>
					<span className="badge" style={{ fontSize: '0.9375rem', padding: '0.5rem 1rem' }}>
						<span className="star">★</span>
						{avgRating} ({book.reviewsCount} {book.reviewsCount === 1 ? 'review' : 'reviews'})
					</span>
					{canEdit && (
						<Link to={`/books/${book._id}/edit`} className="btn">
							Edit Book
						</Link>
					)}
				</div>
			</div>

			<div className="card">
				<h3 style={{ marginTop: 0, marginBottom: '1rem' }}>
					Reviews ({reviews.length})
				</h3>
				{reviews.length === 0 ? (
					<p className="muted">No reviews yet. Be the first to review this book!</p>
				) : (
					<ul className="list">
						{reviews.map((r) => (
							<li key={r._id} className="list-item">
								<div className="vstack" style={{ gap: '0.5rem', alignItems: 'flex-start' }}>
									<div className="hstack" style={{ gap: '0.5rem' }}>
										<strong>{r.userId?.name || 'User'}</strong>
										<span className="muted">•</span>
										<span className="badge" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
											<span className="star">★</span> {r.rating}
										</span>
									</div>
									{r.reviewText && (
										<p style={{ fontSize: '0.9375rem', margin: 0 }}>{r.reviewText}</p>
									)}
								</div>
							</li>
						))}
					</ul>
				)}
			</div>

			{user && (
				<form onSubmit={saveReview} className="card vstack">
					<h3 style={{ marginTop: 0 }}>
						{editing ? 'Edit Your Review' : 'Add Your Review'}
					</h3>
					{error && <div className="error-message">{error}</div>}
					<div className="vstack" style={{ gap: '0.5rem' }}>
						<label className="label">Rating</label>
						<select 
							className="select" 
							value={form.rating} 
							onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
						>
							{[1, 2, 3, 4, 5].map(n => (
								<option key={n} value={n}>
									{'★'.repeat(n)} ({n} {n === 1 ? 'star' : 'stars'})
								</option>
							))}
						</select>
					</div>
					<div className="vstack" style={{ gap: '0.5rem' }}>
						<label className="label">Review (Optional)</label>
						<textarea 
							className="textarea" 
							placeholder="Share your thoughts about this book..." 
							value={form.reviewText} 
							onChange={(e) => setForm({ ...form, reviewText: e.target.value })} 
						/>
					</div>
					<div className="hstack" style={{ gap: '0.75rem', justifyContent: 'flex-end' }}>
						{editing && (
							<button type="button" className="btn danger" onClick={deleteReview}>
								Delete Review
							</button>
						)}
						<button type="submit" className="btn">
							{editing ? 'Update Review' : 'Submit Review'}
						</button>
					</div>
				</form>
			)}
			
			{!user && (
				<div className="card empty-state">
					<p className="muted">Please <Link to="/login">log in</Link> to leave a review</p>
				</div>
			)}
		</div>
	);
}