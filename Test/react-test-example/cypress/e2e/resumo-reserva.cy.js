/* eslint-disable no-undef */
describe('Resumo da reserva', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/')
  })


  it('comeca com 1 noite e total de r$350', () => {
    cy.get('input[type=number]').should('have.value', '1')
    cy.contains('Total: R$ 350').should('be.visible')
  })
  
  it('calcula 3 noite e total de r$350', () => {
    cy.get('input[type=number]').type('{selectall}3')
    cy.contains('Total: R$ 1050').should('be.visible')
  })

  it('mais de 7 noites ganha 10%', () => {
    cy.get('input[type=number]').type('{selectall}7')
    cy.contains('Total: R$ 2205').should('be.visible')
  })

  it('1 noite e tem fidelidade', () => {
    cy.get('input[type=number]').type('{selectall}2')
    cy.get('input[type=checkbox]').check()
    cy.contains('Total: R$ 630').should('be.visible')
  })
})