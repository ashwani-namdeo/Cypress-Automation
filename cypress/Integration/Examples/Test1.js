/// <reference types="Cypress" />


describe ('My First Test Suite', function(){

it ('My First Test Case', function()
{


cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/")
cy.get('.search-keyword').type('ca')

//cy.get('.product').should('have.length', 5)
//cy.wait(1000)
// Parent-Child Chaining to find the number of elements on a Web Page.

//cy.get('.products').find('.product').should('have.length', 4)
//cy.wait(1000)

// Hardcoding the indexes to find the Add to Cart button and Click on the same.
//cy.get('.products').find('.product').eq(0).contains('ADD TO CART').click()
//cy.get('.products').find('.product').eq(1).contains('ADD TO CART').click()
//cy.get('.products').find('.product').eq(2).contains('ADD TO CART').click()
//cy.get('.products').find('.product').eq(3).contains('ADD TO CART').click()
//cy.wait(3000)

// Dynamically finding an item and clicking on the Add to Cart button of the same.
cy.get('.products').find('.product').each(($e1, index, $list) => {
const item = $e1.find('h4.product-name').text()
if (item.includes('Cashwes')){
$e1.find('.button').click()
}
})

// To check if the Brand Name is displayed on the URL or not.
//cy.get('.brand').should('have.text', 'GREENKART')
})
})