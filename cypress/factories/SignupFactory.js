var faker = require('faker')

export default {
    user: function () {

        var firstName = faker.name.firstName()
        var lastName = faker.name.lastName()
        var phone = '(83) 99951 2020'
        var password = 'Teste22!'

        var data = {
            username: firstName,
            email: faker.internet.email(lastName),
            password: password,
            password_conf: password,

            firstName: firstName,
            lastName: lastName,
            phone: phone,

            country: 'Brasil',
            city: 'jp',
            address: 'Rua teste',
            state: 'PB',
            postalcode: '58411000',

        }

        return data

    }

}