/// <reference types="Cypress" />
import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

// Miembros esperados del equipo (trabajo individual).
const TEAM = [
  { name: 'Mateo Sánchez Arias' },
];

Given('el usuario visita la página de about', () => {
  // La ruta /about solo se renderiza cuando los datos han cargado, por lo que
  // simulamos (mock) la respuesta de la API del ministerio para que la app
  // abandone el estado "Cargando..." sin depender de la red.
  cy.intercept('GET', '**/EstacionesTerrestres/**', {
    statusCode: 200,
    body: { ListaEESSPrecio: [] },
  }).as('getFuelPrices');
  cy.visit('/about');
});

Then('debería ver el número de equipo', () => {
  cy.get('.about-container .team-number')
    .should('be.visible')
    .and('contain', 'nº 23');
});

Then('debería ver el nombre de cada miembro del equipo', () => {
  cy.get('.about-member').should('have.length', TEAM.length);
  TEAM.forEach((member) => {
    cy.get('.about-member .member-name').contains(member.name).should('be.visible');
  });
});

Then('debería ver la aportación de cada miembro del equipo', () => {
  cy.get('.about-member .member-contribution')
    .should('have.length', TEAM.length)
    .each(($el) => {
      cy.wrap($el).invoke('text').should('have.length.greaterThan', 0);
    });
});
