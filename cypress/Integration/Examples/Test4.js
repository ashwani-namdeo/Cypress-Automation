/// <reference types="Cypress" />


describe ('My First Test Suite', function(){

it ('My Fourth Test Case', function()
{
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

    // How to deal with Alerts & Pop-ups.
    cy.get('#alertbtn').click()
    cy.get('[value= "Confirm"]').click()


})
})
