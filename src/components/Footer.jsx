import React from 'react'
import './Footer.css'

// Listado de integrantes del equipo. Al tratarse de un trabajo individual,
// el equipo está formado por un único miembro.
const TEAM_MEMBERS = [
  'Mateo Sánchez Arias',
];

const Footer = () => {
  return (
    <footer className="app-footer">
      <h2>Miembros del equipo</h2>
      <ul className="team-members">
        {TEAM_MEMBERS.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <p className="footer-copy">Buscasofa &middot; Equipo nº 23</p>
    </footer>
  )
}

export default Footer
