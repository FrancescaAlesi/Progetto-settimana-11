import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { Form, Button, InputGroup, Badge, Dropdown } from 'react-bootstrap';
import { FaHeart, FaSearch, FaUserCircle } from "react-icons/fa";
import { FaHouseChimney } from "react-icons/fa6";

export default function Sidebar() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const likedCount = useSelector(
        (state) => state.liked.content.length + (state.liked.artists?.length || 0)
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = query.trim();
        if (trimmed.length >= 3) {
            navigate(`/search?q=${encodeURIComponent(trimmed)}`);
        }
    };

    return (
        <aside className="sidebar-container bg-black text-white p-3 d-flex flex-column">
            <Link to="/" className="text-decoration-none text-white mb-4">
                <img src="/img/Logo.png" alt="Spotify" className="sidebar-logo" />
            </Link>

            <nav className="d-flex flex-column gap-3 mb-4">
                <NavLink to="/" className="nav-link-sidebar text-decoration-none text-white-50 fs-5 d-flex align-items-center gap-2">
                    <FaHouseChimney /> <span>Home</span>
                </NavLink>
                
                <NavLink to="/preferiti" className="nav-link-sidebar text-decoration-none text-white-50 fs-5 d-flex align-items-center gap-2">
                    <FaHeart /> <span>Preferiti  </span>
                        {likedCount > 0 && (
                            <Badge bg="success" pill className="fs-6 ms-1">
                                {likedCount}
                            </Badge>
                        )}
                </NavLink>
            </nav>

            <Form onSubmit={handleSubmit}>
                <InputGroup size="sm">
                    <Form.Control type="text" placeholder="Cerca (min. 3 caratteri)" value={query} onChange={(e) => setQuery(e.target.value)} className="sidebar-search-input rounded-start-pill ps-3" aria-label="Cerca brano o artista" />
                    <Button variant="outline-secondary" type="submit" className="rounded-end-pill pe-3 d-flex align-items-center justify-content-center" aria-label="Cerca">
                        <FaSearch size={13} />
                    </Button>
                </InputGroup>
            </Form>

            {/* <--- SOSTITUITO QUI ---> */}
            <div className="mt-auto pt-4 pb-2">
                <Dropdown drop="up" className="w-100">
                    <Dropdown.Toggle
                        variant="outline-light"
                        id="auth-dropdown"
                        className="w-100 rounded-pill fw-semibold py-2 d-flex align-items-center justify-content-center gap-2 btn-login"
                    >
                        <FaUserCircle size={18} />
                        <span>Account</span>
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="w-100 p-2 mb-2 shadow rounded-4 auth-dropdown-menu">
                        <div className="d-grid gap-2 sidebar-auth-buttons">
                            <Button
                                variant="light"
                                size="sm"
                                className="rounded-pill fw-semibold py-2 btn-signup"
                            >
                                Sign Up
                            </Button>

                            <Button
                                variant="outline-light"
                                size="sm"
                                className="rounded-pill fw-semibold py-2 btn-login"
                            >
                                Login
                            </Button>
                        </div>

                        <Dropdown.Divider className="my-2 opacity-25" />

                        <div className="text-center small text-white-50">
                            <a href="#cookie" onClick={(e) => e.preventDefault()} className="text-white-50 text-decoration-none sidebar-footer-link">
                                Cookie Policy
                            </a>
                            {' | '}
                            <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-white-50 text-decoration-none sidebar-footer-link">
                                Privacy
                            </a>
                        </div>
                    </Dropdown.Menu>
                </Dropdown>
            </div>
        </aside>
    );
}
