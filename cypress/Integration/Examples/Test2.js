// Adding items to cart, Checking the Bag & proceeding to the Checkout page.

/// <reference types="Cypress" />


describe ('My First Test Suite', function(){

it ('My Second Test Case', function()
{
cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/")
cy.get('.search-keyword').type('ca')
cy.wait(1000)
cy.get('.products').find('.product').each(($e1, index, $list) => 
    {
const item = $e1.find('h4.product-name').text()
if (item.includes('Cashews'))
        {
            $e1.find('button').click() 
        } 
    })
cy.get('.cart-icon > img').click()
cy.contains('PROCEED TO CHECKOUT').click()
cy.contains('Place Order').click()

})

})
