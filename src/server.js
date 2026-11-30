const express = require('express');
const config = require('./config');
const sequelize = require('./db/sequelize');

const app = express();
app.use(express.json());

app.get('/', (req, res) => { res.json('A szerver fut!') });

(async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        app.listen(config.port, () => console.log(`Szerver fut: http://localhost:${config.port}`));
    } catch (error) {
        console.error('DB hiba! ', error.message);
        process.exit(1);
    }
})();