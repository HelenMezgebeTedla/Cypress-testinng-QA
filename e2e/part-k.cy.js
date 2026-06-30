describe('Part K: Keyboard Actions', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Execute key strokes', () => {
    cy.get('#name').type('{enter}');
    cy.get('#name').type('{tab}');
    cy.get('body').type('{esc}');
    cy.get('#name').type('{uparrow}');
    cy.get('#name').type('{downarrow}');
    cy.get('#name').type('{leftarrow}');
    cy.get('#name').type('{rightarrow}');
    cy.get('#name').type('{del}');
    cy.get('#name').type('{backspace}');
  });
});
