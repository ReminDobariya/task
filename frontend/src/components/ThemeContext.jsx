import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

const DARK = {
	'--bg': '#0a0e14',
	'--bg-secondary': '#13171e',
	'--panel': '#1a1f2b',
	'--panel-hover': '#222937',
	'--muted': '#8892a6',
	'--text': '#e6edf3',
	'--text-secondary': '#b8c1d3',
	'--primary': '#6366f1',
	'--primary-hover': '#4f46e5',
	'--primary-light': 'rgba(99, 102, 241, 0.1)',
	'--accent': '#f59e0b',
	'--accent-light': 'rgba(245, 158, 11, 0.1)',
	'--danger': '#ef4444',
	'--danger-hover': '#dc2626',
	'--success': '#10b981',
	'--border': '#2d3748',
	'--border-light': '#374151',
	'--shadow': 'rgba(0, 0, 0, 0.3)',
	'--shadow-lg': 'rgba(0, 0, 0, 0.5)',
};

const LIGHT = {
	'--bg': '#f8fafc',
	'--bg-secondary': '#f1f5f9',
	'--panel': '#ffffff',
	'--panel-hover': '#f8fafc',
	'--muted': '#64748b',
	'--text': '#0f172a',
	'--text-secondary': '#475569',
	'--primary': '#6366f1',
	'--primary-hover': '#4f46e5',
	'--primary-light': 'rgba(99, 102, 241, 0.1)',
	'--accent': '#f59e0b',
	'--accent-light': 'rgba(245, 158, 11, 0.1)',
	'--danger': '#ef4444',
	'--danger-hover': '#dc2626',
	'--success': '#10b981',
	'--border': '#e2e8f0',
	'--border-light': '#cbd5e1',
	'--shadow': 'rgba(0, 0, 0, 0.1)',
	'--shadow-lg': 'rgba(0, 0, 0, 0.15)',
};

export function ThemeProvider({ children }) {
	const [mode, setMode] = useState(() => {
		const saved = localStorage.getItem('theme');
		return saved || 'dark';
	});

	useEffect(() => {
		const vars = mode === 'dark' ? DARK : LIGHT;
		Object.entries(vars).forEach(([k, v]) => {
			document.documentElement.style.setProperty(k, v);
		});
		localStorage.setItem('theme', mode);
		
		// Add smooth transition on theme change
		document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
	}, [mode]);

	const value = useMemo(
		() => ({ 
			mode, 
			toggle: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')) 
		}), 
		[mode]
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme must be used within ThemeProvider');
	}
	return context;
}