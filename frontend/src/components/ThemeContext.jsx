import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
	const [mode, setMode] = useState(() => {
		const saved = localStorage.getItem('theme');
		return saved || 'dark';
	});

	useEffect(() => {
		// Remove both classes first
		document.body.classList.remove('light-theme', 'dark-theme');
		
		// Add the current theme class
		if (mode === 'light') {
			document.body.classList.add('light-theme');
		}
		
		// Save to localStorage
		localStorage.setItem('theme', mode);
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