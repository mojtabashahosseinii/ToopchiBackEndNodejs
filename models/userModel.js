const pool = require("../mysqlDatabase");

class userModel {
    static updateRefCode = async (ref) => {
        const [result] = await pool.query(
            `UPDATE User SET refCode = ?`,
            [ref]
        );
        return result;
    };
}
module.exports = userModel;