Feature: Footer con los miembros del equipo

  Scenario: El usuario ve los nombres del equipo en el footer
    Given el usuario navega a la home
    Then debería ver el footer de la aplicación
    And debería ver el nombre "Mateo Sánchez Arias" en el footer
