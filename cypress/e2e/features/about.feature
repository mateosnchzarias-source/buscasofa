Feature: Página "Quienes somos"

  Scenario: El usuario ve la información del equipo en la página /about
    Given el usuario visita la página de about
    Then debería ver el número de equipo
    And debería ver el nombre de cada miembro del equipo
    And debería ver la aportación de cada miembro del equipo
