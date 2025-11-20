/// <reference types="cypress" /> 
// resolver de dependecies

describe("Register form", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/") // Si on lance pas l'app, ça ne peut pas marcher 
  })

  it("should fill out and submit the register form", () => {
      cy.get("#name").type("John Doe")
      cy.get("#email").type("john@example.com")
      cy.get("#password").type("password123")
      cy.get("#confirm-password").type("password123")
      cy.wait(1000)
      cy.get("button[type='submit'").click()
    
    })

    // Vérification simulée, echec puisque pas de backend

})
