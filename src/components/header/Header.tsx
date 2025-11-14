import { useEffect, useState } from "react";
import "./index.css"

const Header = () => {
    const [darkMode, setDarkMode] = useState<boolean | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem('darkMode');
        const isDark = stored === 'true';
        setDarkMode(isDark);
    }, []);

    useEffect(() => {
        if (darkMode === null) return;
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('darkMode', String(darkMode));
    }, [darkMode]);

    const handleToggleTheme = () => {
        setDarkMode((prev) => (prev === null ? true : !prev));
    };

    return (
        <header>
            <h2>
                React Interview Kit
            </h2>
            <button
                onClick={handleToggleTheme}
                aria-label="Toggle dark mode"
            >
                {darkMode ? 'Light' : 'Dark'}
            </button>
        </header>
    )
}

export default Header
