describe('Part J: Browser Interactions', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Navigate, reload and dialogs', () => {
    cy.go('back');
    cy.go('forward');
    cy.reload();

    cy.get('a').contains('Blogger').invoke('removeAttr', 'target').click();

    cy.on('window:alert', (text) => {
      expect(text).to.equal('Press a button!');
    });

    cy.on('window:confirm', () => true);

    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('John Doe');
    });
  });
});
