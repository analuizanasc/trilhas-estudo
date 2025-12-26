import signup from "../pages/SignupPage"
import UserFactory from "../factories/UserFactory"

class ShoppingPage {
    login() {
        signup.start()
        var existingUser = UserFactory.existingUser()
        signup.login(existingUser.username, existingUser.password)
        signup.signinbutton()
        signup.validateSignin(existingUser.username)
    }

    productsinthecart() {
        cy.get('#speakersImg').click()
        cy.get('#24').click()
        cy.get('.fixedBtn').click()
        cy.get('.pages > .ng-scope').click()
        cy.get('#miceImg').click()
        cy.get('#30').click()
        cy.get('.fixedBtn').click()
        cy.get('#shoppingCartLink').click()
        cy.get('tbody > :nth-child(1) > :nth-child(2) > .roboto-regular').contains('HP ROAR MINI WIRELESS SPEAKER')
        cy.get('label[class="roboto-regular productName ng-binding"]').contains('HP Z4000 WIRELESS MOUSE')
    }

}

export default new ShoppingPage;