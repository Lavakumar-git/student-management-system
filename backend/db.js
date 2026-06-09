const oracledb = require("oracledb");

const dbConfig = {
  user: "system",
  password: "system",
  connectString: "localhost/XE"
};

async function getConnection() {
  return await oracledb.getConnection(dbConfig);
}

module.exports = getConnection;