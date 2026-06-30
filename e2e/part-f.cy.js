describe('Part F: Working with Elements', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Interactions with elements', () => {
    cy.get('button').contains('Copy Text').click();
    cy.get('input#name').type('Jane Doe');
    cy.get('input#email').type('jane@example.com');
    cy.get('#sunday').check().should('be.checked');
    cy.get('#male').check().should('be.checked');
    cy.get('#country').select('Canada');
    cy.get('textarea#textarea').type('123 Testing Street');
    cy.get('a').contains('Blogger').should('have.attr', 'href');
    cy.get('img.header-image').should('have.attr', 'src');
  });
});
