import { useNavigate, Navigate } from 'react-router-dom';
import './Profile.css';

// Página de perfil del usuario autenticado.
// Muestra los datos básicos de la sesión (nombre de usuario y email) y permite
// cerrar la sesión. Si no hay un usuario autenticado, redirige al login.
function Profile({ user, onLogout }) {
  const navigate = useNavigate();

  // Recuperamos los datos persistidos en el login (email, etc.)
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem('user')) || {};
  } catch {
    stored = {};
  }

  // Si no hay sesión iniciada, no se puede ver el perfil.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate('/');
  };

  return (
    <div className="profile-container">
      <h1>Perfil de usuario</h1>
      <div className="profile-card">
        <div className="profile-avatar" aria-hidden="true">
          {String(user).charAt(0).toUpperCase()}
        </div>
        <ul className="profile-data">
          <li>
            <span className="profile-label">Nombre de usuario:</span>{' '}
            <span className="profile-username">{user}</span>
          </li>
          {stored.email && (
            <li>
              <span className="profile-label">Email:</span>{' '}
              <span className="profile-email">{stored.email}</span>
            </li>
          )}
          <li>
            <span className="profile-label">Estado:</span>{' '}
            <span className="profile-status">Sesión activa</span>
          </li>
        </ul>
      </div>
      <button className="profile-logout" onClick={handleLogout}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Profile;
