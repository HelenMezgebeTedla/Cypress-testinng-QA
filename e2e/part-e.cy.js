describe('Part E: Assertions Practice', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Assertion examples', () => {
    cy.get('#name').should('be.visible');
    cy.get('#name').should('exist');
    cy.get('.title').should('contain', 'Automation');
    cy.get('.title').should('have.text', 'Automation Testing Practice');
    cy.get('#name').should('have.value', '');
    cy.get('#productTable tbody tr').should('have.length', 5);
    cy.get('#name').should('be.enabled');
    cy.get('#name').should('not.be.disabled');
    cy.get('#male').should('not.be.checked');
    cy.get('#name').should('have.attr', 'placeholder', 'Enter Name');
  });
});
