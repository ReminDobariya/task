import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

const DARK = {
	'--bg': '#0f1216',
	'--panel': '#171a1f',
	'--muted': '#9aa3b2',
	'--text': '#e6e8eb',
	'--primary': '#6b8cff',
	'--primary-600': '#5273ea',
	'--accent': '#ffd166',
	'--danger': '#ff6b6b',
	'--border': '#262a31',
};

const LIGHT = {
	'--bg': '#f7f8fb',
	'--panel': '#ffffff',
	'--muted': '#6b7280',
	'--text': '#0f172a',
	'--primary': '#3b82f6',
	'--primary-600': '#2563eb',
	'--accent': '#f59e0b',
	'--danger': '#ef4444',
	'--border': '#e5e7eb',
};

export function ThemeProvider({ children }) {
	const [mode, setMode] = useState(() => localStorage.getItem('theme') || 'dark');

	useEffect(() => {
		const vars = mode === 'dark' ? DARK : LIGHT;
		Object.entries(vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
		localStorage.setItem('theme', mode);
	}, [mode]);

	const value = useMemo(() => ({ mode, toggle: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')) }), [mode]);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	return useContext(ThemeContext);
}
