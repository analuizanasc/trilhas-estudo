import UserFactory from "../factories/UserFactory"
import signup from "../pages/SignupPage"

import shopping from "../pages/ShoppingPage"

describe ('Shopping cart', () => {

    //COMO ENCONTRAR DADO DE HTML DENTRO DE TAG ?   
    it.only('Validate add product to shopping cart with user logged in', () => {
        shopping.login()
        shopping.productsinthecart()
    })

    it('Validate add product to shopping cart before login', () => {

    })

    it(`Validate products' price sum`, () => {

    })

    it('Validate erase product from cart', () => {

    })

    it('Add product and checkout', () => {

    })

    it('Edit product from cart', () => {

    })

    it('Try to add unavailable product', () => {

    })
})

//-----------------------------------------------------------

describe('Checkout products', () => {
    it('Edit shipping details', () => {

    })

    it('Checkout with credit card', () => {
        cy.get('#checkOutPopUp').click()
    })

    it('Inconsistent card number', () => {

    })

    it('Inconsistent cvv number', () => {

    })
    it('Required field missing', () => {

    })

    it('Validate message during card number typing', () => {

    })

    it('Validate requiered field missing message and button', () => {

    })

    it('Checkout with safepay', () => {

    })

    it('Inconsistent safepay username', () => {

    })

    it('Inconsistent safepay password', () => {

    })
})