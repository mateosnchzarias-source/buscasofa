import { Link } from 'react-router-dom';
import './NotFound.css';

// Página mostrada cuando el usuario accede a una ruta que no existe (HTTP 404).
// El texto principal es el que comprueba la prueba de aceptación notfound.feature.
function NotFound() {
  return (
    <div className="notfound-container">
      <h1 className="notfound-code">404</h1>
      <p className="notfound-message">No hemos encontrado la página que buscas</p>
      <Link className="notfound-home" to="/">Volver a la página principal</Link>
    </div>
  );
}

export default NotFound;
