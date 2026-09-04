const mysql = require('mysql2');
require('dotenv').config();
const conn=mysql.createConnection({
    user:process.env.USER,
    host:process.env.HOST,
    password:process.env.PASSWORD,
    database:process.env.DB
})
module.exports =conn