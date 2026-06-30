describe('Part H: Forms', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Fill out entire form layout', () => {
    cy.get('#name').type('John');
    cy.get('#email').type('john@example.com');
    cy.get('#phone').type('1234567890');
    cy.get('#textarea').type('123 Testing Lane');
    cy.get('#male').check();
    cy.get('#country').select('United States');
    cy.get('#sunday').check();
    cy.get('input[type="submit"]').should('exist');
  });
});
