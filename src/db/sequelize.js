const { Sequelize } = require("sequelize");
const config = require("../config");

const { host, port, name, user, password } = config.database;

const sequelize = new Sequelize(name, user, password, {
    host,
    port,
    dialect: "mysql",
    logging: false,
    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
});

module.exports = sequelize;
