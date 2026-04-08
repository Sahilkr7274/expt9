// 5. End-to-End Tests - Cypress
describe('App E2E Tests', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  describe('Counter E2E', () => {
    it('displays initial count of 0', () => {
      cy.get('[data-testid="count-display"]').should('contain', 'Count: 0');
    });

    it('increments counter', () => {
      cy.contains('Increment').click();
      cy.get('[data-testid="count-display"]').should('contain', 'Count: 1');
    });

    it('decrements counter', () => {
      cy.contains('Increment').click().click().click();
      cy.contains('Decrement').click();
      cy.get('[data-testid="count-display"]').should('contain', 'Count: 2');
    });

    it('resets counter', () => {
      cy.contains('Increment').click().click();
      cy.contains('Reset').click();
      cy.get('[data-testid="count-display"]').should('contain', 'Count: 0');
    });
  });

  describe('TodoList E2E', () => {
    it('adds a new todo', () => {
      cy.get('[aria-label="todo-input"]').type('Buy milk');
      cy.contains('Add').click();
      cy.get('[data-testid="todo-text"]').should('contain', 'Buy milk');
    });

    it('toggles todo completion', () => {
      cy.get('[aria-label="todo-input"]').type('Test task');
      cy.contains('Add').click();
      cy.get('[data-testid="todo-text"]').click();
      cy.get('[data-testid="todo-text"]').should('have.css', 'text-decoration').and('include', 'line-through');
    });

    it('deletes a todo', () => {
      cy.get('[aria-label="todo-input"]').type('Delete me');
      cy.contains('Add').click();
      cy.get('[aria-label="delete"]').click();
      cy.get('[data-testid="todo-list"]').children().should('have.length', 0);
    });
  });

  describe('LoginForm E2E', () => {
    it('shows error for invalid email', () => {
      cy.get('[aria-label="email"]').type('invalidemail');
      cy.get('[aria-label="password"]').type('password123');
      cy.contains('Login').click();
      cy.get('[data-testid="error-msg"]').should('contain', 'Invalid email');
    });

    it('shows error for short password', () => {
      cy.get('[aria-label="email"]').type('test@test.com');
      cy.get('[aria-label="password"]').type('123');
      cy.contains('Login').click();
      cy.get('[data-testid="error-msg"]').should('contain', 'Password too short');
    });
  });
});