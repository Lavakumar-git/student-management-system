const getConnection = require("./db");

async function test() {
  try {
    const conn = await getConnection();

    console.log("Oracle Connected Successfully");

    await conn.close();
  } catch (err) {
    console.error(err);
  }
}

test();