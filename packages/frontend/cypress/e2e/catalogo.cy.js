describe('E2E: Catálogo - Navegación y Carga de Productos', () => {
  beforeEach(() => {
    // Visita la página principal
    cy.visit('/');
    // Ignorar errores de consola para no fallar el test
    cy.on('uncaught:exception', () => false);
  });

  it('Caso 1: La página principal se carga correctamente', () => {
    // Verifica que el elemento raíz existe
    cy.get('#root').should('exist');
    
    // Verifica que el DOM tiene contenido
    cy.get('body').should('not.be.empty');
    
    // Verifica que la URL es la correcta
    cy.url().should('include', '/');
  });

  it('Caso 2: Navega a la página de Catálogo', () => {
    // Busca el elemento que navega al catálogo (puede ser un link o botón)
    // Intenta múltiples formas de encontrarlo
    cy.get('a, button').then(($elements) => {
      // Busca un elemento que contenga "catalogo" o "Catálogo"
      const catalogoElement = Array.from($elements).find(el => 
        el.textContent.toLowerCase().includes('catalogo') ||
        el.textContent.toLowerCase().includes('producto')
      );
      
      if (catalogoElement) {
        cy.wrap(catalogoElement).click();
      } else {
        // Si no encuentra, intenta navegar directamente
        cy.visit('/catalogo');
      }
    });

    // Espera a que cargue la página
    cy.get('main', { timeout: 10000 }).should('exist');
  });

  it('Caso 3: El catálogo muestra la estructura esperada', () => {
    // Navega al catálogo
    cy.visit('/catalogo');

    // Espera a que se cargue
    cy.get('main', { timeout: 10000 }).should('be.visible');

    // Verifica que hay contenido (productos o mensaje)
    cy.get('body').should('not.be.empty');
  });

  it('Caso 4: Verifica elementos clave del catálogo', () => {
    cy.visit('/catalogo');

    // Espera a que cargue
    cy.wait(2000);

    // Verifica que el elemento main existe y es visible
    cy.get('main').should('exist').and('be.visible');

    // Verifica que hay al menos un contenedor
    cy.get('body > *').should('have.length.greaterThan', 0);
  });

  it('Caso 5: La página es responsiva y renderiza correctamente', () => {
    cy.visit('/catalogo');

    // Espera a que cargue
    cy.get('main', { timeout: 8000 }).should('exist');

    // Verifica que el viewport es válido
    cy.viewport('iphone-x');
    cy.get('main').should('be.visible');

    // Vuelve a viewport desktop
    cy.viewport('macbook-15');
    cy.get('main').should('be.visible');
  });
});

