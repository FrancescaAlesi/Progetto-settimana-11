import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Preferiti from './pages/Preferiti';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="search" element={<SearchResults />} />
                <Route path="preferiti" element={<Preferiti />} />
            </Route>
        </Routes>
    );
}
