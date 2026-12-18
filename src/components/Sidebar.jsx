import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { Form, Button, InputGroup, Badge } from 'react-bootstrap';
import { FaHeart } from "react-icons/fa";
import { FaHouseChimney } from "react-icons/fa6";

export default function Sidebar() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
     const likedCount = useSelector((state) => state.liked.content.length);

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
                    <Form.Control type="text" placeholder="Cerca (min. 3 caratteri)" value={query} onChange={(e) => setQuery(e.target.value)} className="sidebar-search-input bg-dark text-white border-secondary" aria-label="Cerca brano o artista" />
                    <Button variant="outline-secondary" type="submit">
                        GO
                    </Button>
                </InputGroup>
            </Form>
        </aside>
    );
}
