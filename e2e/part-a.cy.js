describe('Part A: Test Structure - User Authentication', () => {

  before(() => {
    cy.log(':wrench: BEFORE: Creating test user via API (runs once)');
    cy.wrap({ userId: 'user_123', email: 'test@example.com' }).as('testUser');
  });

  beforeEach(() => {
    cy.log(':arrows_counterclockwise: BEFOREEACH: Visiting homepage and clearing state');
    cy.visit('https://testautomationpractice.blogspot.com/');
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it('should load the automation practice page', () => {
    cy.title().should('include', 'Automation');
    cy.get('h1').should('contain', 'Automation');
  });

  it('should have a name input field', () => {
    cy.get('#name').should('exist').and('be.visible');
  });

  it('should have an email input field', () => {
    cy.get('#email').should('exist').and('be.visible');
  });

  afterEach(() => {
    cy.log(':broom: AFTEREACH: Resetting form fields');
  });

  after(() => {
    cy.log(':white_check_mark: AFTER: Cleaning up test data (runs once)');
  });
});

describe('Part A: Nested Describe Example', () => {
  describe('Login Form', () => {
    beforeEach(() => {
      cy.visit('https://testautomationpractice.blogspot.com/');
    });

    it('should have username field', () => {
      cy.get('#name').should('exist');
    });

    it('should have email field', () => {
      cy.get('#email').should('exist');
    });
  });

  describe('Form Elements', () => {
    beforeEach(() => {
      cy.visit('https://testautomationpractice.blogspot.com/');
    });

    it('should have radio buttons', () => {
      cy.get('#male').should('exist');
      cy.get('#female').should('exist');
    });

    it('should have checkboxes', () => {
      cy.get('#sunday').should('exist');
    });
  });
});






describe('Part B: Assertions - expect() vs should()', () => {

  beforeEach(() => {
    cy.visit('https://testautomationpractice.blogspot.com/');
  });

  it('expect() Example 1: Asserting API response', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/users/1')
      .then((response) => {
        expect(response.status).to.equal(200);
        expect(response.body).to.have.property('id', 1);
        expect(response.body.name).to.be.a('string');
      });
  });

  it('expect() Example 2: Asserting computed values', () => {
    cy.get('table#productTable tbody tr').then(($rows) => {
      const rowCount = $rows.length;
      expect(rowCount).to.be.greaterThan(0);
      expect(rowCount).to.equal(5);
    });
  });

  it('expect() Example 3: Asserting on plain JavaScript objects', () => {
    const user = {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      role: 'admin',
      isActive: true,
      permissions: ['read', 'write', 'delete']
    };

    expect(user.name).to.be.a('string');
    expect(user.email).to.include('@');
    expect(user.isActive).to.be.true;
    expect(user.role).to.equal('admin');
    expect(user.permissions).to.have.length(3);
    expect(user).to.have.property('permissions');
  });

  it('should() Example 1: Asserting element visibility and text', () => {
    cy.get('#name').should('be.visible');
    cy.get('#name').should('have.attr', 'placeholder', 'Enter Name');

    cy.get('#name').type('John Doe');
    cy.get('#name').should('have.value', 'John Doe');
  });

  it('should() Example 2: Asserting element state and attributes', () => {
    cy.get('#sunday').check();
    cy.get('#sunday').should('be.checked');

    cy.get('#name')
      .should('be.visible')
      .and('have.attr', 'id', 'name')
      .and('have.attr', 'placeholder', 'Enter Name');
  });

  it('should() Example 3: Asserting on multiple elements', () => {
    cy.get('table#productTable tbody tr').should('have.length', 5);

    cy.get('table#productTable tbody tr').each(($row) => {
      cy.wrap($row).find('td').should('have.length.at.least', 1);
    });

    cy.get('table#productTable tbody tr:first-child td:first-child')
      .should('contain', '1');
  });

  it('comparison: expect() vs should() on same scenario', () => {
    cy.get('#name').should('be.visible');

    cy.get('#name').then(($input) => {
      expect($input.val()).to.equal('');
      expect($input.is(':visible')).to.be.true;
    });

    cy.get('#name').type('Test');
    cy.get('#name').should('have.value', 'Test');
  });
});





describe('Part E: Assertions Practice Suite', () => {

  beforeEach(() => {
    cy.visit('https://testautomationpractice.blogspot.com/');
  });

  it('Executes all ten required assertions successfully', () => {
    cy.get('.title').should('be.visible');

    cy.get('#name').should('exist');

    cy.get('.form-group').first().should('contain', 'Name:');

    cy.get('button.start').should('have.text', 'START');

    cy.get('#name').type('Alex').should('have.value', 'Alex');

    cy.get('#productTable tbody tr').should('have.length', 5);

    cy.get('#email').should('be.enabled');

    cy.get('#name').should('not.be.disabled');

    cy.get('#male').check().should('be.checked');

    cy.get('.wikipedia-search-wiki-link').should('have.attr', 'target', '_blank');
  });
});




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
    cy.get('.header-logo img').should('have.attr', 'src');
  });
});
