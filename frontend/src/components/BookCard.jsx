import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
	return (
        <Link to={`/books/${book._id}`} className="card book-card" style={{ display:'block', padding: 14 }}>
            <div className="vstack" style={{ gap: 8 }}>
                <div className="hstack" style={{ justifyContent:'space-between', gap: 10 }}>
                    <strong style={{ lineHeight: 1.3 }}>{book.title}</strong>
                    <span className="badge"><span className="star">★</span>{(book.averageRating ?? 0).toFixed ? book.averageRating.toFixed(1) : book.averageRating}</span>
                </div>
                <div className="muted">by {book.author}</div>
                <div className="muted" style={{ fontSize: 12 }}>{book.genre} • {book.year}</div>
            </div>
        </Link>
	);
}
