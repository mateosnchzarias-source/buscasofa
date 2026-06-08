import React from 'react'
import './About.css'

// Datos del equipo. Para un trabajo individual hay un único integrante,
// pero la estructura admite varios miembros sin cambios.
const TEAM_NUMBER = 23;

const TEAM = [
  {
    name: 'Mateo Sánchez Arias',
    contribution:
      'Implementación completa del MVP siguiendo TDD/BDD: corrección de las ' +
      'pruebas de aceptación rotas, desarrollo de la página de no encontrada, ' +
      'la página de perfil de usuario y las nuevas pruebas de Footer, About y ' +
      'perfil con Cypress y Cucumber.',
  },
];

const About = () => {
  return (
    <div className="about-container">
      <h1>Quienes somos</h1>

      <p id="info" className="team-number">
        Somos el equipo nº <span className="team-number-value">{TEAM_NUMBER}</span>
      </p>

      <ul className="about-members">
        {TEAM.map((member) => (
          <li key={member.name} className="about-member">
            <h2 className="member-name">{member.name}</h2>
            <p className="member-contribution">{member.contribution}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default About
