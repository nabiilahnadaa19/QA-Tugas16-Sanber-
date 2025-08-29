describe('OrangeHRM Login Tests', () => {
  const baseUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('TC01 - Login dengan username dan password valid (Positive)', () => {
    cy.intercept('GET', '**/api/v2/dashboard/employees/action-summary', {
      statusCode: 200,
      body: { success: true }
    }).as('dashboard');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.wait('@dashboard').its('response.statusCode').should('eq', 200);
    cy.url().should('include', '/dashboard');
  });

  it('TC02 - Login dengan username invalid (Negative)', () => {
    cy.intercept('GET', '**/core/i18n/messages', {
      statusCode: 200,
      body: { success: false, message: 'Invalid credentials' }
    }).as('loginFail');

    cy.get('input[name="username"]').type('nabiilahnadaa');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginFail');
    cy.get('.oxd-alert-content').should('contain', 'Invalid credentials');
  });

  it('TC03 - Login dengan password invalid (Negative)', () => {
    cy.intercept('GET', '**/core/i18n/messages', {
      statusCode: 200,
      body: { success: false, message: 'Invalid credentials' }
    }).as('loginFail');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('nabiilah123');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginFail');
    cy.get('.oxd-alert-content').should('contain', 'Invalid credentials');
  });

  it('TC04 - Login dengan mengosongkan field username (Negative)', () => {
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.get('.oxd-input-group__message').should('contain', 'Required');
  });

  it('TC05 - Login dengan mengosongkan field password (Negative)', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('button[type="submit"]').click();
    cy.get('.oxd-input-group__message').should('contain', 'Required');
  });

  it('TC06 - Login dengan mengosongkan semua field (Negative)', () => {
    cy.get('button[type="submit"]').click();
    cy.get('.oxd-input-group__message').should('contain', 'Required');
  });

  it('TC07 - Login menggunakan autofill (Positive)', () => {
    cy.intercept('GET', '**/api/v2/dashboard/employees/action-summary', {
      statusCode: 200,
      body: { success: true }
    }).as('dashboard');

    cy.get('input[name="username"]').invoke('val', 'Admin').trigger('input');
    cy.get('input[name="password"]').invoke('val', 'admin123').trigger('input');
    cy.get('button[type="submit"]').click();

    cy.wait('@dashboard').its('response.statusCode').should('eq', 200);
    cy.url().should('include', '/dashboard');
  });

  it('TC08 - Lupa password (Positive)', () => {
    cy.intercept('GET', '**/core/i18n/message', {
      statusCode: 200,
      body: { success: true }
    }).as('resetRequest');

    cy.contains('Forgot your password?').click();
    cy.url().should('include', '/requestPasswordResetCode');
    cy.get('h6').should('contain', 'Reset Password');
  });
});
