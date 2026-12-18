import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Preferiti from './pages/Preferiti';
import NotFound from './pages/NotFound';
import Artist from './pages/Artist';
import Album from './pages/Album';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="search" element={<SearchResults />} />
                <Route path="preferiti" element={<Preferiti />} />
                <Route path="artista/:nome" element={<Artist />} />
                <Route path="album/:id" element={<Album />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}
