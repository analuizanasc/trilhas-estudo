class SignupPage {
    start() {
        cy.visit('')
        cy.get('.logo > a').should('be.visible')
    }

    login(username, password) {
        cy.get('#menuUserSVGPath').click()
        cy.get('.ng-valid[name="username"]').type(username)
        cy.get('.ng-valid[name="password"]').type(password)
    }

    signinbutton() {
        cy.get('#sign_in_btnundefined').click()
    }

    createAccountPage() {
        cy.get('#menuUser').click()
        cy.get('.create-new-account').click()
    }

    requiredFields(data) {
        cy.get('.ng-pristine[name="usernameRegisterPage"]').type(data.username)
        cy.get('.ng-pristine[name="emailRegisterPage"]').type(data.email)
        cy.get('.ng-pristine[name="passwordRegisterPage"]').type(data.password)
        cy.get('.ng-pristine[name="confirm_passwordRegisterPage"]').type(data.password)
    }

    allFields(data) {
        cy.get('.ng-pristine[name="usernameRegisterPage"]').type(data.username)
        cy.get('.ng-pristine[name="emailRegisterPage"]').type(data.email)
        cy.get('.ng-pristine[name="passwordRegisterPage"]').type(data.password)
        cy.get('.ng-pristine[name="confirm_passwordRegisterPage"]').type(data.password)
        cy.get('.ng-pristine[name="first_nameRegisterPage"]').type(data.firstName)
        cy.get('.ng-pristine[name="last_nameRegisterPage"]').type(data.lastName)
        cy.get('.ng-pristine[name="phone_numberRegisterPage"]').type(data.phone)

        cy.get('.ng-pristine[name="countryListboxRegisterPage"]').select('Brazil') 
        cy.get('.ng-pristine[name="cityRegisterPage"]').type(data.city)
        cy.get('.ng-pristine[name="addressRegisterPage"]').type(data.address)
        cy.get('.ng-isolate-scope .ng-pristine[name="state_/_province_/_regionRegisterPage"]').type(data.state + '{force:true}') //COMO RESOLVER???
        cy.get('.ng-pristine[name="postal_codeRegisterPage"]').type(data.postalcode)
    }

    someFields(data) {
        cy.get('.ng-pristine[name="usernameRegisterPage"]').type(data.username)
        cy.get('.ng-pristine[name="emailRegisterPage"]').type(data.email)
        cy.get('.ng-pristine[name="passwordRegisterPage"]').type(data.password)
        cy.get('.ng-pristine[name="confirm_passwordRegisterPage"]').type(data.password)

        cy.get('.ng-pristine[name="first_nameRegisterPage"]').type(data.firstName)
        cy.get('.ng-pristine[name="last_nameRegisterPage"]').type(data.lastName)
        cy.get('.ng-pristine[name="phone_numberRegisterPage"]').type(data.phone)
    }

    agreeCheckBox() {
        cy.get('[type="checkbox"]').uncheck({force:true})
        //check the checkbox indicated
        cy.get('.inputContainer > .ng-pristine[type="checkbox"]').check()
    }

    registerAccount() {
        cy.get('#register_btnundefined').click()
    }

    loginErrorMessage(expectedMessage) {
        cy.get('#signInResultMessage').should('have.text', expectedMessage)
    }

    validateSignin(username) {
        cy.get('#menuUserLink').contains(username)
    }

    usernameMissingMessage(expectedMessage) {
        cy.get('[a-hint="Username"] > .inputContainer > label.invalid').should('have.text', expectedMessage)
    }

    disableSigninButton() {
        cy.get('#sign_in_btnundefined').should('have.class', 'invalid')
    }

    disabledRegisterButton() {
        cy.get('#register_btnundefined').should('be.disabled')
    }

    fieldErrorMessage(expectedMessage) {
        cy.get('label[class="animated invalid"]').should('have.text', expectedMessage)
    }

}

export default new SignupPage;