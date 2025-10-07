import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [token, setToken] = useState(() => localStorage.getItem('token') || null);

	useEffect(() => {
		if (token && !user) {
			api.get('/auth/me')
				.then((res) => setUser(res.data.user))
				.catch(() => {
					setToken(null);
					localStorage.removeItem('token');
				});
		}
	}, [token, user]);

	const value = useMemo(() => ({
		user,
		isAuthenticated: Boolean(user && token),
		login: async ({ email, password }) => {
			const res = await api.post('/auth/login', { email, password });
			localStorage.setItem('token', res.data.token);
			setToken(res.data.token);
			setUser(res.data.user);
		},
		register: async ({ name, email, password }) => {
			const res = await api.post('/auth/register', { name, email, password });
			localStorage.setItem('token', res.data.token);
			setToken(res.data.token);
			setUser(res.data.user);
		},
		logout: () => {
			localStorage.removeItem('token');
			setToken(null);
			setUser(null);
		},
	}), [user, token]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}
