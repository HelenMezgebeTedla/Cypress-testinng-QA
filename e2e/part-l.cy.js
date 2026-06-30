describe('Part L: Scrolling', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Scroll actions', () => {
    cy.scrollTo('bottom');
    cy.scrollTo('top');
    cy.get('#productTable').scrollIntoView().should('be.visible');
  });
});
