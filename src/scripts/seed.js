const bcrypt = require('bcrypt');
const config = require('../config');
const { sequelize, User, Product, Customer } = require('../models');
const users = require('../../seed-data/users.json');
const products = require('../../seed-data/products.json');
const customers = require('../../seed-data/customers.json');

(async () => {
    const created = {
        users: 0,
        products: 0,
        customers: 0,
    };

    try {
        await sequelize.sync();

        for (const u of users) {
            const hash = await bcrypt.hash(u.password, config.bcryptRounds);
            const [, wasCreated] = await User.findOrCreate({
                where: { email: u.email },
                defaults: { ...u, password: hash },
            });
            if (wasCreated) created.users += 1;
        }

        for (const p of products) {
            const [, wasCreated] = await Product.findOrCreate({
                where: { name: p.name },
                defaults: p,
            });
            if (wasCreated) created.products += 1;
        }

        for (const customer of customers) {
            const [, wasCreated] = await Customer.findOrCreate({
                where: { email: customer.email },
                defaults: customer,
            });
            if (wasCreated) created.customers += 1;
        }
    } catch (error) {
        console.error('Hiba a seed futtatása közben:', error);
    } finally {
        console.log('Létrehozott új sorok:');
        console.log(`users: ${created.users}`);
        console.log(`products: ${created.products}`);
        console.log(`customers: ${created.customers}`);
        await sequelize.close();
    }
})();