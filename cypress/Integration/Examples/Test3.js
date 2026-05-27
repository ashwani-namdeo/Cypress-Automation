/// <reference types="Cypress" />


describe ('My First Test Suite', function(){

it ('My Third Test Case', function()
{
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

    // How to deal with Checkboxes.
    cy.get('#checkBoxOption1') .check() .should('be.checked') .and('have.value', 'option1')

    // How to Un-check a Checkbox.
    cy.get('#checkBoxOption1') .uncheck() .should('not.be.checked')

    // How to check multiple Checkboxes at a time
    cy.get("input[type='checkbox']") .check(['option2', 'option3']) .should('be.checked') .and('have.value', 'option2', 'option3')

    // How to deal with Dropdowns (Static & Dynamic)
    // Static Dropdowns
    cy.get('select').select('option2').should('have.value', 'option2')
    cy.get('select').select('option1').should('have.value', 'option1')
    cy.get('select').select('option3').should('have.value', 'option3')

    // Dynamic Dropdowns
    cy.get('#autocomplete').type('Ind')
    cy.get('.ui-menu-item div').each(($e1, index, $list) => {

        if ($e1.text() === "India")
        {
            $e1.click()
        }
        })
    cy.get('#autocomplete').should('have.value', 'India')

    // How to deal with Visible & Invisible stuffs
    cy.get('#displayed-text').should('be.visible')
    cy.get('#hide-textbox').click()
    cy.get('#displayed-text').should('not.be.visible')
    cy.get('#show-textbox').click()
    cy.get('#displayed-text').should('be.visible')

    // How to deal with Radio Buttons
    cy.get('[value= "radio2"]').check().should('be.checked')
    cy.get('[value= "radio3"]').check().should('be.checked')
    cy.get('[value= "radio1"]').check().should('be.checked')









})


})
