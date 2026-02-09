import { useLocation, Link } from 'react-router-dom';

const sectionTitles: Record<string, string> = {
  '/cuadre-de-caja': 'Cuadre de Caja',
  '/cajeras': 'Cajeras',
  '/turnos': 'Turnos',
  '/historial': 'Historial',
  '/configuracion': 'Configuracion',
};

export default function Header() {
  const location = useLocation();
  const pathParts = location.pathname.split('/').filter(Boolean);
  const baseSection = `/${pathParts[0] || ''}`;
  const sectionTitle = sectionTitles[baseSection] || 'Bravo Operaciones';
  const isDetailView = pathParts.length > 1;

  return (
    <header className="top-header">
      {isDetailView ? (
        <div className="breadcrumb">
          <Link to={baseSection}>{sectionTitle}</Link>
          <span className="breadcrumb-separator">/</span>
          <span>Detalle</span>
        </div>
      ) : (
        <h2>{sectionTitle}</h2>
      )}
    </header>
  );
}
