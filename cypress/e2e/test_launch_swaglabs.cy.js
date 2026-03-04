import { loginFunction } from "../Pages/loginPage";

describe('Validate the login functionality in swag labs application', () => {

  beforeEach (() => {
    cy.visit('https://www.saucedemo.com')
  })
  
  it('Successful login test', () => {
  
    loginFunction('standard_user' , 'secret_sauce')
  })



  it('login test Failure', () => {

    loginFunction('standard_user','mathew')
    validateErrorMessage('Epic sadface: Username and password do not match any user in this service')
  })

  
   it('logged out user', () => {

    loginFunction('locked_out_user','secret_sauce')
     validateErrorMessage('Epic sadface: Sorry, this user has been locked out.')
  })
})