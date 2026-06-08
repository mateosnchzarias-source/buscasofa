/// <reference types="Cypress" />
import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('el usuario navega a la home', () => {
  cy.visit('/');
});

Then('debería ver el footer de la aplicación', () => {
  cy.get('footer.app-footer').should('exist');
});

Then('debería ver el nombre {string} en el footer', (name) => {
  cy.get('footer.app-footer').should('be.visible').and('contain', name);
});
