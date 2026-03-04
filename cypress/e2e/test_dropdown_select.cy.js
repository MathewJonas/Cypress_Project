const { it } = require("mocha")

describe('Validate the dropdown value ', () => {

    it('Select the country dropdown value', () => {
        cy.visit('https://demo.guru99.com/test/newtours/register.php')
        cy.get('select[name="country"]').select('ALGERIA')
    })

       
})

