import { Route, Routes } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import BooksList from './pages/BooksList';
import BookDetails from './pages/BookDetails';
import BookForm from './pages/BookForm';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Profile from './pages/Profile';

function App() {
	return (
		<>
			<Navbar />
			<main className="container">
				<Routes>
					<Route path="/" element={<BooksList />} />
					<Route path="/books/new" element={<ProtectedRoute><BookForm /></ProtectedRoute>} />
					<Route path="/books/:id/edit" element={<ProtectedRoute><BookForm /></ProtectedRoute>} />
					<Route path="/books/:id" element={<BookDetails />} />
					<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
					<Route path="/signup" element={<Signup />} />
					<Route path="/login" element={<Login />} />
				</Routes>
			</main>
		</>
	);
}

export default App;
