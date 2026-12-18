import { Link } from 'react-router';
import { Button } from 'react-bootstrap';

export default function NotFound() {
    return (
        <div className="not-found-page d-flex flex-column align-items-center justify-content-center text-center py-5">
            <h1 className="display-1 fw-bold text-success mb-2">404</h1>
            <h2 className="h4 mb-3">Pagina non trovata</h2>
            <p className="text-white-50 mb-4">
                L&apos;indirizzo che stai cercando non esiste o è stato spostato.
            </p>
            <Button as={Link} to="/" variant="success" className="px-4 rounded-pill">
                Torna alla Home
            </Button>
        </div>
    );
}