import "./index.css";
import { useTheme } from "./ThemeContext";

const Header = () => {
    const { darkMode, toggleDarkMode } = useTheme();

    return (
        <header>
            <h2>
                React Interview Kit
            </h2>
            <button
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                data-testid="theme-toggle-button"
            >
                {darkMode ? 'Light' : 'Dark'}
            </button>
        </header>
    );
};

export default Header;
