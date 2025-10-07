import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';
import Hero from '../components/Hero';
import GenrePills from '../components/GenrePills';
import BookCard from '../components/BookCard';

export default function BooksList() {
	const [searchParams, setSearchParams] = useSearchParams();
	const pageParam = parseInt(searchParams.get('page') || '1', 10);
	const qParam = searchParams.get('q') || '';
	const genreParam = searchParams.get('genre') || 'All';
	const sortBy = searchParams.get('sortBy') || '';
	const order = searchParams.get('order') || 'desc';

	const [state, setState] = useState({ items: [], total: 0, page: pageParam, pages: 1, loading: true });

	const queryString = useMemo(() => {
		const p = new URLSearchParams();
		p.set('page', String(pageParam));
		if (qParam) p.set('q', qParam);
		if (genreParam && genreParam !== 'All') p.set('genre', genreParam);
		if (sortBy) { p.set('sortBy', sortBy); p.set('order', order); }
		return p.toString();
	}, [pageParam, qParam, genreParam, sortBy, order]);

	useEffect(() => {
		setState((s) => ({ ...s, loading: true }));
		api.get(`/books?${queryString}`)
			.then((res) => setState({ ...res.data, loading: false }))
			.catch(() => setState((s) => ({ ...s, loading: false })));
	}, [queryString]);

	function setParam(obj) {
		const next = new URLSearchParams(searchParams);
		Object.entries(obj).forEach(([k, v]) => v === undefined ? next.delete(k) : next.set(k, v));
		setSearchParams(next);
	}

	return (
		<div className="vstack" style={{ gap: 20 }}>
			<Hero onSearch={(q)=>setParam({ q, page: '1' })} />
			<div className="card" style={{ padding: 12 }}>
				<div className="hstack" style={{ justifyContent:'space-between', flexWrap:'wrap', gap: 8 }}>
					<GenrePills value={genreParam} onChange={(g)=>setParam({ genre: g, page: '1' })} />
					<div className="hstack">
						<select className="select" value={sortBy} onChange={(e)=>setParam({ sortBy: e.target.value || undefined, page:'1' })}>
							<option value="">Sort</option>
							<option value="year">Year</option>
							<option value="rating">Rating</option>
						</select>
						<select className="select" value={order} onChange={(e)=>setParam({ order: e.target.value, page:'1' })}>
							<option value="desc">Desc</option>
							<option value="asc">Asc</option>
						</select>
					</div>
				</div>
			</div>

			{state.loading ? (
				<p className="muted">Loading...</p>
			) : state.items.length === 0 ? (
				<div className="card vstack" style={{ alignItems:'start' }}>
					<p className="muted">No books found. Try adjusting search or filters.</p>
				</div>
			) : (
				<>
					<div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap: 16 }}>
						{state.items.map((b) => <BookCard key={b._id} book={b} />)}
					</div>
					<div className="pagination">
						<button className="btn ghost" disabled={state.page <= 1} onClick={() => setParam({ page: String(state.page - 1) })}>Prev</button>
						<span className="muted">Page {state.page} / {state.pages}</span>
						<button className="btn ghost" disabled={state.page >= state.pages} onClick={() => setParam({ page: String(state.page + 1) })}>Next</button>
					</div>
				</>
			)}
		</div>
	);
}
