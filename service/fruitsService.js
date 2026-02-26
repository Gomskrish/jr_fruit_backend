const connectionString = require("../database/connection");
const commonService = require("../api/commonService");
const constants = require("../constants");
const { Pool } = require("pg");

const clientConnection = {
  user: connectionString.user,
  host: connectionString.host,
  database: connectionString.database,
  password: connectionString.password,
  port: connectionString.port,
};


module.exports.fruitList = async () => {
  const client = new Pool(clientConnection);
  try {
    const result = await client.query(`SELECT * FROM tbl_fruits`);
    return result.rows || [];
  } catch (err) {

    throw new Error(err.message);
  }
};



module.exports.createfruit = async (data) => {

   const client = new Pool(clientConnection);
  try {
    if (!data) throw new Error("Request body missing");

    const {
      fr_tname,
      fr_ename,
      fr_stsid,
      fr_maker,
      fr_checker,
      fr_price
    } = data;

    if (!fr_tname || !fr_ename || fr_price == null) {
      throw new Error("Required fields missing");
    }

      const result = await client.query(
      `INSERT INTO tbl_fruits
       (fr_tname, fr_ename, fr_stsid, fr_created, fr_maker, fr_checker, fr_price)
       VALUES ($1,$2,$3,NOW(),$4,$5,$6)
       RETURNING *`,
      [
        fr_tname,
        fr_ename,
        Number(fr_stsid),
        Number(fr_maker),
        Number(fr_checker),
        Number(fr_price)
      ]
    );

    return result.rows[0];
   
  } catch (err) {
    console.error("Service Error:", err);
    throw err;
  }
};

module.exports.updatefruit = async (data) => {

   const client = new Pool(clientConnection);
  try {
    const {
      frid,
      fr_tname,
      fr_ename,
      fr_stsid,
      fr_maker,
      fr_checker,
      fr_price
    } = data;

    if (!frid) throw new Error("Fruit ID (frid) is required");
    if (!fr_tname || !fr_ename || fr_price == null) {
      throw new Error("Required fields missing");
    }

    const result = await client.query(
      `UPDATE tbl_fruits
       SET
         fr_tname = $1,
         fr_ename = $2,
         fr_stsid = $3,
         fr_updated = NOW(),
         fr_maker = $4,
         fr_checker = $5,
         fr_price = $6
       WHERE frid = $7
       RETURNING *`,
      [
        fr_tname,
        fr_ename,
        Number(fr_stsid),
        Number(fr_maker),
        Number(fr_checker),
        Number(fr_price),
        Number(frid)
      ]
    );

    if (result.rowCount === 0) {
      throw new Error("Fruit not found");
    }

    return result.rows[0];

  } catch (err) {
    console.error("Update Fruit Service Error:", err.message);
    throw err;
  }
};
