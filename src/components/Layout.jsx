import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import TopLinks from './TopLinks';
import Player from './Player';

export default function Layout() {
  return (
    <div className="d-flex min-vh-100 app-shell">
      <Sidebar />
      <main className="main-content flex-grow-1 p-4">
        <TopLinks />
        <Outlet />
      </main>
      <Player />
    </div>
  );
}
