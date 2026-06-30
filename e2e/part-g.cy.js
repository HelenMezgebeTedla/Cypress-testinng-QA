describe('Part G: Waiting Strategies', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Alternative waiting approach', () => {
    cy.intercept('GET', '**/testautomationpractice**').as('pageLoad');
    cy.wait('@pageLoad');
    cy.get('#productTable').should('be.visible');
  });
});
