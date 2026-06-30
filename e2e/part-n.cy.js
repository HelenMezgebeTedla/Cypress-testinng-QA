describe('Part N: Mini Project', () => {
  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('Complete interactive check list components', () => {
    cy.get('#name').type('Jane Doe').should('have.value', 'Jane Doe');
    cy.get('#email').type('jane@example.com');
    
    cy.get('#country').select('Canada').should('have.value', 'canada');
    
    cy.get('#sunday').check().should('be.checked');
    cy.get('#sunday').uncheck().should('not.be.checked');
    
    cy.get('#female').check().should('be.checked');
    
    cy.get('#fileInput').selectFile({
      contents: Cypress.Buffer.from('project upload file'),
      fileName: 'project.txt',
      mimeType: 'text/plain',
    });
    
    cy.get('#productTable').scrollIntoView().should('be.visible');
    
    cy.get('.title').should('exist').and('contain', 'Automation Testing Practice');
  });
});





describe('Part C: Basic Cypress Commands', () => {

  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('cy.visit() - Visit a page', () => {
    cy.url().should('include', 'testautomationpractice');
    cy.title().should('include', 'Automation');
  });

  it('cy.type() - Type into a textbox', () => {
    cy.get('#name').type('John Doe');
    cy.get('#name').should('have.value', 'John Doe');

    cy.get('#email').type('john@example.com');
    cy.get('#email').should('have.value', 'john@example.com');
  });

  it('cy.click() - Click a button', () => {
    cy.get('#male').click();
    cy.get('#male').should('be.checked');
  });

  it('cy.clear() - Clear a field', () => {
    cy.get('#name').type('Old Name');
    cy.get('#name').should('have.value', 'Old Name');

    cy.get('#name').clear();
    cy.get('#name').should('have.value', '');

    cy.get('#name').type('New Name');
    cy.get('#name').should('have.value', 'New Name');
  });

  it('cy.check() - Check a checkbox', () => {
    cy.get('#sunday').should('not.be.checked');
    cy.get('#sunday').check();
    cy.get('#sunday').should('be.checked');

    cy.get('#monday').check();
    cy.get('#tuesday').check();
    cy.get('#monday').should('be.checked');
    cy.get('#tuesday').should('be.checked');
  });

  it('cy.uncheck() - Uncheck a checkbox', () => {
    cy.get('#sunday').check();
    cy.get('#sunday').should('be.checked');

    cy.get('#sunday').uncheck();
    cy.get('#sunday').should('not.be.checked');
  });

  it('cy.select() - Select from a dropdown', () => {
    cy.get('#country').select('Canada');
    cy.get('#country').should('have.value', 'canada');

    cy.get('#country').select('uk');
    cy.get('#country').should('have.value', 'uk');
  });

  it('cy.scrollIntoView() - Scroll to an element', () => {
    cy.contains('Static Web Table').scrollIntoView();
    cy.contains('Static Web Table').should('be.visible');

    cy.get('#name').scrollIntoView();
    cy.get('#name').should('be.visible');
  });

  it('cy.selectFile() - Upload a file', () => {
    cy.writeFile('cypress/fixtures/sample.txt', 'Hello World from Cypress Automation');
    cy.get('input[type="file"]').first().selectFile('cypress/fixtures/sample.txt', { force: true });
  });

  it('cy.trigger() - Hover over an element', () => {
    cy.get('.dropbtn').scrollIntoView().trigger('mouseover');
  });

  it('cy.rightclick() - Right click', () => {
    cy.get('#name').rightclick();
  });

  it('cy.dblclick() - Double click', () => {
    cy.get('button[onclick="myFunction1()"]').dblclick();
    cy.get('#field2').should('have.value', 'Hello World!');
  });

  it('cy.type() - Press keyboard keys', () => {
    cy.get('#name').type('John{enter}');
    cy.get('#name').type('{selectall}{backspace}');
    cy.get('#name').should('have.value', '');

    cy.get('#name').type('Jane');
    cy.get('#name').should('have.value', 'Jane');
  });
});







describe('Part D: Locators', () => {

  beforeEach(() => {
    cy.visit('https://blogspot.com');
  });

  it('cy.get() - Query by various selectors', () => {
    cy.get('#name').should('exist');
    cy.get('.form-control').should('have.length.at.least', 1);
    cy.get('[placeholder="Enter Name"]').should('exist');
    cy.get('input').should('have.length.at.least', 5);
  });

  it('cy.contains() - Find by text', () => {
    cy.contains('Name:').should('be.visible');
    cy.contains('label', 'Name:').should('exist');
    cy.contains('Automation').should('exist');
  });

  it('.find() - Find descendants', () => {
    cy.get('.form-group').first().find('input').should('exist');
  });

  it('.children() - Get direct children', () => {
    cy.get('table tbody').first().children('tr').should('have.length.at.least', 1);
  });

  it('.parent() - Get parent element', () => {
    cy.get('#name').parent().should('exist');
  });

  it('.closest() - Find nearest ancestor', () => {
    cy.get('#name').closest('.form-group').should('exist');
  });

  it('.eq() - Get element by index', () => {
    cy.get('table tbody tr').eq(0).should('exist');
  });

  it('.first() - Get first element', () => {
    cy.get('table tbody tr').first().should('exist');
  });

  it('.last() - Get last element', () => {
    cy.get('table tbody tr').last().should('exist');
  });

  it('.within() - Scope within element', () => {
    cy.get('table').first().within(() => {
      cy.get('tr').should('have.length.at.least', 1);
    });
  });

  it('Why are IDs preferred?', () => {
    cy.get('#name').should('exist');
  });

  it('What are CSS selectors?', () => {
    cy.get('input[type="text"]').should('exist');
  });

  it('What are data attributes (data-cy, data-testid)?', () => {
    cy.get('[data-testid]').should('not.exist');
  });

  it('Why are long CSS selectors discouraged?', () => {
    cy.get('#name').should('exist');
  });
});






