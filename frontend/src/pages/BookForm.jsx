import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';

const GENRES = ['Fiction', 'Non-Fiction', 'Mystery', 'Thriller', 'Romance', 'Sci-Fi', 'Fantasy', 'Biography', 'History', 'Self-Help'];

export default function BookForm() {
	const { id } = useParams();
	const navigate = useNavigate();
	const isEdit = Boolean(id);
	const [form, setForm] = useState({ title: '', author: '', description: '', genre: '', year: '' });
	const [error, setError] = useState('');
	const [fieldErrors, setFieldErrors] = useState({});

	useEffect(() => {
		if (isEdit) {
			api.get(`/books/${id}`).then((res) => setForm({
				title: res.data.book.title,
				author: res.data.book.author,
				description: res.data.book.description,
				genre: res.data.book.genre,
				year: res.data.book.year,
			}));
		}
	}, [id, isEdit]);

	async function onSubmit(e) {
		e.preventDefault();
		setError('');
		setFieldErrors({});
		const nextFieldErrors = {};
		const currentYear = new Date().getFullYear();
		if (!form.title.trim()) nextFieldErrors.title = 'Title is required';
		if (!form.author.trim()) nextFieldErrors.author = 'Author is required';
		if (!form.genre.trim()) nextFieldErrors.genre = 'Genre is required';
		if (!form.description.trim()) nextFieldErrors.description = 'Description is required';
		const yearNum = Number(form.year);
		if (Number.isNaN(yearNum)) nextFieldErrors.year = 'Year must be a number';
		else if (yearNum < 1) nextFieldErrors.year = 'Year must be at least 1';
		else if (yearNum > currentYear) nextFieldErrors.year = `Year cannot be greater than ${currentYear}`;
		if (Object.keys(nextFieldErrors).length) { setFieldErrors(nextFieldErrors); return; }
		try {
			if (isEdit) {
				await api.put(`/books/${id}`, { ...form, year: yearNum });
			} else {
				await api.post('/books', { ...form, year: yearNum });
			}
			navigate('/');
		} catch (err) {
			setError(err.response?.data?.message || 'Failed');
		}
	}

	return (
		<div className="vstack" style={{ gap: 16 }}>
			<button className="back-btn" onClick={() => navigate(-1)}>&larr; Back</button>
			<div className="card" style={{ maxWidth: 720, margin: '0 auto', width: '100%' }}>
				<h2 className="page-title">{isEdit ? 'Edit Book' : 'Add Book'}</h2>
				{error && <p style={{ color:'var(--danger)' }}>{error}</p>}
				<form onSubmit={onSubmit} className="vstack">
					<label className="label">Title</label>
					<input className="input" placeholder="Title" value={form.title} onChange={(e)=>setForm({ ...form, title: e.target.value })} />
					{fieldErrors.title && <span className="muted" style={{ color:'var(--danger)' }}>{fieldErrors.title}</span>}
					<label className="label">Author</label>
					<input className="input" placeholder="Author" value={form.author} onChange={(e)=>setForm({ ...form, author: e.target.value })} />
					{fieldErrors.author && <span className="muted" style={{ color:'var(--danger)' }}>{fieldErrors.author}</span>}
					<label className="label">Genre</label>
					<select className="select" value={form.genre} onChange={(e)=>setForm({ ...form, genre: e.target.value })}>
						<option value="">Select a genre</option>
						{GENRES.map(g => <option key={g} value={g}>{g}</option>)}
					</select>
					{fieldErrors.genre && <span className="muted" style={{ color:'var(--danger)' }}>{fieldErrors.genre}</span>}
					<label className="label">Published Year</label>
					<input className="input" type="number" placeholder="2024" min="1" max={new Date().getFullYear()} value={form.year} onChange={(e)=>setForm({ ...form, year: e.target.value })} />
					{fieldErrors.year && <span className="muted" style={{ color:'var(--danger)' }}>{fieldErrors.year}</span>}
					<label className="label">Description</label>
					<textarea className="textarea" placeholder="Description" value={form.description} onChange={(e)=>setForm({ ...form, description: e.target.value })} />
					{fieldErrors.description && <span className="muted" style={{ color:'var(--danger)' }}>{fieldErrors.description}</span>}
					<div className="hstack" style={{ justifyContent: 'flex-end' }}>
						<button type="submit" className="btn">Save</button>
					</div>
				</form>
			</div>
		</div>
	);
}