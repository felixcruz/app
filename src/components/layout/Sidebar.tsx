import { NavLink } from 'react-router-dom';
import {
  Calculator,
  Users,
  Clock,
  History,
  Settings,
} from 'lucide-react';

const navItems = [
  { to: '/cuadre-de-caja', label: 'Cuadre de Caja', icon: Calculator },
  { to: '/cajeras', label: 'Cajeras', icon: Users },
  { to: '/turnos', label: 'Turnos', icon: Clock },
  { to: '/historial', label: 'Historial', icon: History },
  { to: '/configuracion', label: 'Configuracion', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1>Bravo</h1>
        <span>Operaciones</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' active' : ''}`
            }
          >
            <item.icon />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
