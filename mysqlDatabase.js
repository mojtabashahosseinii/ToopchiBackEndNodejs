const mysql = require("mysql2");

const pool = mysql
  .createPool({
    host: "nanaga-parbat.liara.cloud",
    port: "30401",
    database: "condescending_montalcini",
    user: "root",
    password: "2tsi485WnUGYNb1xWkQ9O1Ru",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  })
  .promise();

module.exports = pool;
