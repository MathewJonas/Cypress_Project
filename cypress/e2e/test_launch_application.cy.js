describe('Validate the application is launching', () => {
  
  it('Launch Simplilearn', () => {
    cy.visit('https://www.simplilearn.com/')
  })

  it('Launch Google', () => {
    cy.visit('https://www.google.com/')
  })
})
