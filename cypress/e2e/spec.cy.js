describe('Teste de Login válido', () => {
  before(() => {
    cy.visit('https://ifvest.jcr.ifsp.edu.br/login');
    cy.get('[name="usuario"]').type('rsm123');
    cy.get('[name="senha"]').type('Rsmteste0123*');
    cy.get('.btn-login').click();
    cy.get(':nth-child(1) > .ag-courses-item_link > .ag-courses-item_title')
    cy.url().should('include', '/usuario/inicioLogado'); // preciso ajustar essa rota  pós-login
  });
//Erro começa aqui ??
  it('Deve acessar a página de questões após login', () => {
    cy.contains('span.nav__name', 'Questões').click();
    cy.url().should('include', '/questoes');
  });

  it('Deve criar uma questão objetiva', () => {
    cy.contains('Objetiva').click();
    cy.get('[name="titulo"]').type('Qual é a capital do Brasil?');
    cy.get('[name="alternativaA"]').type('São Paulo');
    cy.get('[name="alternativaB"]').type('Rio de Janeiro');
    cy.get('[name="alternativaC"]').type('Brasília');
    cy.get('[name="alternativaD"]').type('Curitiba');
    cy.get('[name="correta"]').select('C');
    cy.get('button[type="submit"]').click();
    cy.contains('Questão criada com sucesso').should('be.visible');
  });
});
