import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar, { MenuButton } from './Sidebar';

const titles = {
  '/': {
    title: 'Dashboard',
    subtitle: 'Live view of inventory, uniforms, and RFID activity',
  },
  '/consumables': {
    title: 'Consumables',
    subtitle: 'Stock → RFID → Issue → Alerts',
  },
  '/uniforms': {
    title: 'Uniform Management',
    subtitle: 'Tag · Dispatch · Day-in / Day-out · Return',
  },
  '/rfid': {
    title: 'RFID & Devices',
    subtitle: 'Readers, printers, tags, and scan events',
  },
  '/users': {
    title: 'Users & Access',
    subtitle: 'Roles, employees, nurses, and uniform mapping',
  },
  '/reports': {
    title: 'Reports & Analytics',
    subtitle: 'Stock, consumption, allocation, and movement',
  },
};

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const meta = titles[pathname] || titles['/'];

  return (
    <div className="app-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="main">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
            <MenuButton onClick={() => setOpen(true)} />
            <div>
              <h2>{meta.title}</h2>
              <p>{meta.subtitle}</p>
            </div>
          </div>
          <div className="topbar-actions">
            <span className="badge badge-ok">Web + Mobile Ready</span>
            <span className="badge badge-info">Client Prototype</span>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
