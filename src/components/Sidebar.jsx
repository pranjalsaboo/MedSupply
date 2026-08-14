import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Shirt,
  Radio,
  Users,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';

const nav = [
  {
    label: 'Overview',
    items: [{ to: '/', icon: LayoutDashboard, text: 'Dashboard' }],
  },
  {
    label: 'Inventory Flows',
    items: [
      { to: '/consumables', icon: Package, text: 'Consumables' },
      { to: '/uniforms', icon: Shirt, text: 'Uniforms' },
    ],
  },
  {
    label: 'Platform',
    items: [
      { to: '/rfid', icon: Radio, text: 'RFID & Devices' },
      { to: '/users', icon: Users, text: 'Users & Access' },
      { to: '/reports', icon: BarChart3, text: 'Reports' },
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 12h16M12 4v16" stroke="#5EEAD4" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="12" cy="12" r="4.5" stroke="#F0FDFA" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="brand-text">
            <h1>MedSupply</h1>
          </div>
          <button
            className="icon-btn"
            style={{ marginLeft: 'auto', display: open ? 'grid' : 'none', background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff' }}
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={16} />
          </button>
        </div>

        {nav.map((section) => (
          <div className="nav-section" key={section.label}>
            <div className="nav-label">{section.label}</div>
            {section.items.map(({ to, icon: Icon, text }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Icon />
                {text}
              </NavLink>
            ))}
          </div>
        ))}

        <div className="sidebar-foot">
          <div className="user-chip">
            <div className="avatar">RK</div>
            <div>
              <strong>Rajesh Kumar</strong>
              <small>Admin · Prototype</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export function MenuButton({ onClick }) {
  return (
    <button className="menu-toggle" onClick={onClick} aria-label="Open menu">
      <Menu size={18} />
    </button>
  );
}
