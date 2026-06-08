/// <reference types="cypress" />
// Pruebas de la página de perfil de usuario (/perfil).
// Esta es la tercera prueba de libre elección. Implementa una funcionalidad
// que el Header ya referenciaba (enlace al perfil del usuario autenticado)
// pero que no existía. La prueba simula (mock) tanto la API de precios como la
// de login para ser determinista y no depender ni de la red ni del servidor.

describe('Perfil de usuario', () => {
  const fakeUser = {
    username: 'mateo',
    email: 'mateo@test.com',
    password: 'Test1234!',
  };

  beforeEach(() => {
    // 1) Evitamos depender de la API real del ministerio: la app deja de
    //    mostrar "Cargando..." y renderiza las rutas.
    cy.intercept('GET', '**/EstacionesTerrestres/**', {
      statusCode: 200,
      body: { ListaEESSPrecio: [] },
    }).as('getFuelPrices');

    // 2) Simulamos la respuesta del backend de login.
    cy.intercept('POST', '**/api/login', {
      statusCode: 200,
      body: {
        message: 'Login correcto',
        token: 'fake-jwt-token',
        username: fakeUser.username,
      },
    }).as('login');
  });

  it('Tras iniciar sesión, el usuario accede a su perfil y puede cerrar sesión', () => {
    cy.visit('/login');

    // Rellenamos y enviamos el formulario de login.
    cy.get('input[name="email"]').type(fakeUser.email);
    cy.get('input[name="password"]').type(fakeUser.password);
    cy.get('form').submit();
    cy.wait('@login');

    // El header muestra el saludo y el enlace al perfil con el nombre de usuario.
    cy.contains('Bienvenido').should('exist');
    cy.get('nav').contains('a', fakeUser.username).click();

    // Estamos en /perfil y vemos los datos de la sesión.
    cy.url().should('include', '/perfil');
    cy.contains('h1', 'Perfil de usuario').should('be.visible');
    cy.get('.profile-username').should('contain', fakeUser.username);
    cy.get('.profile-email').should('contain', fakeUser.email);

    // Cerramos sesión: volvemos a la home y reaparecen los enlaces de invitado.
    cy.get('.profile-logout').click();
    cy.url().should('not.include', '/perfil');
    cy.get('nav a.login').should('exist');
  });

  it('Un usuario no autenticado es redirigido al login al intentar ver el perfil', () => {
    cy.clearLocalStorage();
    cy.visit('/perfil');
    cy.url().should('include', '/login');
  });
});
