const pool = require("../mysqlDatabase");

class cartModel {
    static insertOldCode = async (serial , playerId) => {
        const [result] = await pool.query(
            `insert into Cart (serial , playerId) values (? ,? )`,
            [serial , playerId]
        );
        return result;
    };
}
module.exports = cartModel;