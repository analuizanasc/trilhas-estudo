import signup from '../pages/SignupPage' //funções
import SignupFactory from '../factories/SignupFactory' //dados
import UserFactory from '../factories/UserFactory'

describe('Register', () => {
  it('Happy path - Only required fields', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    signup.requiredFields(user)

    signup.agreeCheckBox()
    signup.registerAccount()
    cy.wait(4000)
    signup.validateSignin(user.username)
  })

  //NAO ESTÁ FINALIZADO -> OLHAR O SIGNUPPAGE
  it.only('Happy path - all fields', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    signup.allFields(user)

    signup.agreeCheckBox()
    signup.registerAccount()
    signup.validateSignin(user.username)
  })

  it('Happy path - some fields', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    signup.someFields(user)

    signup.agreeCheckBox()
    signup.registerAccount()
    signup.validateSignin(user.username)
  })

  //IMPROVE DOING A LOOP IN THE FIELDS
  it('Validate register - Email required field missing', () => {
    signup.start()
    signup.createAccountPage()

    //assign the content of user in SignupFactory to the variable:
    var user = SignupFactory.user()
    //change the content from user.email:
    user.email = ' '
    signup.requiredFields(user)

    signup.agreeCheckBox()
    signup.disabledRegisterButton()
  })

  it('Validate message - Username required field missing', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    user.username = ' '
    signup.requiredFields(user)

    signup.agreeCheckBox()

    cy.get(':nth-child(2) > [a-hint="Username"] > .inputContainer > label.invalid').should('have.text', 'Username field is required')
  })

  // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!BUG!!!!!!!!!!!!!!!!!!!!!!!!
  // botao deveria estar desabilitado
  it('Validate message - Username not consistent', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    user.username = 'ivy'
    signup.requiredFields(user)
    
    signup.fieldErrorMessage('Use  5 character or longer')
 
    signup.agreeCheckBox()
    signup.disabledRegisterButton()    
  })

  it('Validate message - email not consistent', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    user.email = 'teste.com.br'
    signup.requiredFields(user)

    signup.fieldErrorMessage(`Your email address isn't formatted correctly`)
 
    signup.agreeCheckBox()
    signup.disabledRegisterButton()    
  })

  //pode dar erro devido o tamanho dos nomes!
  it('Validate message - password not consistent', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    user.password = 'teste'
    signup.requiredFields(user)

    signup.fieldErrorMessage('One upper letter required')
    
 
    signup.agreeCheckBox()
    signup.disabledRegisterButton()    
  })

  it('Validate button/message - missing email as required fields ', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    user.email = ' '
    signup.requiredFields(user)

    cy.get('[sec-name="userEmail"] .inputContainer label.invalid').should('have.text', 'Email field is required')

    signup.agreeCheckBox()
    signup.disabledRegisterButton()
  })

  it('Validate button/message - missing password as required fields ', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    user.password = ' '
    signup.requiredFields(user)

    cy.get('[a-hint="Password"] .inputContainer label.invalid').should('have.text', 'Password field is required')

    signup.agreeCheckBox()
    signup.disabledRegisterButton()
  })

  it('Validate button - required fields without checkbox', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    signup.requiredFields(user)

    signup.disabledRegisterButton()
  })

  // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!BUG!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  // botao deveria estar desabilitado 
  it('Validate button - Required field missing - username', () => {
    signup.start()
    signup.createAccountPage()

    var user = SignupFactory.user()
    user.username = ' '
    signup.requiredFields(user)

    signup.agreeCheckBox()
    signup.disabledRegisterButton()
  })
})

//-------------------------------------------------------------------------------------------------

describe('Login', () => {
  it('Happy path - Login with correct data', function () {
    signup.start()

    var existingUser = UserFactory.existingUser()
    signup.login(existingUser.username, existingUser.password)
    signup.signinbutton()
    signup.validateSignin(existingUser.username)

    //Other way:
    /* const user = {
      username: 'joana', 
      password: 'Teste22!'
    } signup.login(user.username,user.password) */
  })

  it('Login with an incorrect username', function () {
    signup.start()

    var existingUser = UserFactory.existingUser()
    existingUser.username = 'wrongName'

    signup.login(existingUser.username, existingUser.password)
    signup.signinbutton()
    signup.loginErrorMessage('Incorrect user name or password.')
  })

  it('Login with an incorrect password', function () {
    signup.start()

    var existingUser = UserFactory.existingUser()
    existingUser.username = 'wrongPassword'

    signup.login(existingUser.username, existingUser.password)
    signup.signinbutton()
    signup.loginErrorMessage('Incorrect user name or password.')
  })

  it('Login with an incorrect data', function () {
    signup.start()

    const user = {
      username: 'wrongName',
      password: 'wrongPassword!'
    }

    signup.login(user.username, user.password)
    signup.signinbutton()
    signup.loginErrorMessage('Incorrect user name or password.')
  })

  it('Login missing username field', function () {
    signup.start()

    const user = {
      username: ' ',
      password: 'Teste22!'
    }

    signup.login(user.username, user.password)
    //disabled button validation
    signup.disableSigninButton()
    //username missing message validation
    signup.usernameMissingMessage('Username field is required')
  })

  it('Login with wrong password', function () {
    signup.start()

    const user = {
      username: 'Marina',
      password: 'teste'
    }

    signup.login(user.username, user.password)
    signup.signinbutton()

    //username missing message validation
    cy.get('#signInResultMessage').should('have.text', 'Incorrect user name or password.')
  })

//RESULTADO DIFERENTE DO TESTE MANUAL
/*   it('Validate signin modal after interruption', () => {
    signup.start()

    const user = {
      username: 'aninha',
      password: 'Teste22!'
    }

    signup.login(user.username, user.password)
    cy.get('body').click(0,0)

    signup.start()
    cy.get('#menuUserSVGPath').click()  
  }) */

  // COMO VALIDAR CAMPOS JÁ PREENCHIDOS???????!!!!!!!!!!!!!!!!!!!!
  // TIRAR DÚVIDA SOBRE FORMA DE VALIDAÇÃO FEITA
  it(`Validate 'Remember me'`, function () {
    signup.start()

    const user = {
      username: 'joana',
      password: 'Teste22!'
    }

    signup.login(user.username, user.password)
    cy.get('[class="left option "] input[name="remember_me"]').check() //remember me checkbox
    signup.signinbutton()
    signup.validateSignin(user.username)

    //sign out
    cy.get('.mini-title .option[role="link"][translate="Sign_out"]').click({force: true})

    //signin
    cy.wait(4000)
    cy.get('#menuUserSVGPath').click()
    signup.signinbutton()
    signup.validateSignin(user.username)

    //QUERIA VALIDAR SE OS DADOS SALVOS SÃO OS MESMOS -> ONDE ARMAZENA DADOS DO LOgIN SALVO???
  })

  //COMO VALIDAR QUE NÃO ESTÁ INDO PARA OUTRA PÁGINA? >>>>>>>>>BUG !!!!!!!!!!!!!!!!!!!!!!!
  it('Validate link forgot password', ()=> {
    cy.get('.login a[class*=forgot-Passwowd]').click()
  })
})
