const GENRES = [
	'All',
	'Fiction',
	'Non-Fiction',
	'Mystery',
	'Thriller',
	'Romance',
	'Sci-Fi',
	'Fantasy',
	'Biography',
	'History',
	'Self-Help'
];

export default function GenrePills({ value = 'All', onChange }) {
	return (
		<div className="hstack" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
			{GENRES.map((g) => {
				const active = value === g;
				return (
					<button
						key={g}
						className={`genre-pill ${active ? 'active' : ''}`}
						onClick={() => onChange?.(g)}
					>
						{g}
					</button>
				);
			})}
		</div>
	);
}