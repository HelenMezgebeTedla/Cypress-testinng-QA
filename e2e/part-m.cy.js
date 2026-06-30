describe('Part M: File Upload', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Upload local files', () => {
    cy.get('#fileInput').selectFile('cypress/fixtures/sample.png');
  });
});
