import { Button } from 'react-bootstrap';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

export default function TopLinks() {
  const { theme, toggleTheme } = useTheme();
  const links = [
    'TRENDING',
    'PODCAST',
    'MOODS AND GENRES',
    'NEW RELEASES',
    'DISCOVER',
  ];

  return (
    <div className="d-flex justify-content-between align-items-center mb-4 top-links">
      <div className="d-none d-md-flex justify-content-around align-items-center flex-grow-1">
        {links.map((label) => (
          <a
            key={label}
            href="#top"
            onClick={(e) => e.preventDefault()}
            className="text-decoration-none text-white-50 fw-bold small top-link-item"
          >
            {label}
          </a>
        ))}
      </div>

      <Button
        variant="outline-secondary"
        size="sm"
        className="rounded-circle d-flex align-items-center justify-content-center theme-toggle-btn ms-auto"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
      >
        {theme === 'dark' ? <FaSun size={14} /> : <FaMoon size={14} />}
      </Button>
    </div>
  );
}
