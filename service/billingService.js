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

const pool = new Pool({
  user: connectionString.user,
  host: connectionString.host,
  database: connectionString.database,
  password: connectionString.password,
  port: connectionString.port,
})

module.exports.billList = async () => {
  const client = new Pool(clientConnection);
  try {
   
    const result = await client.query(`SELECT * FROM tbl_bill`);
    return result.rows || [];
  } catch (err) {

    throw new Error(err.message);
  }
};

module.exports.billdetailsList = async () => {
  const client = new Pool(clientConnection);
  try {
   
    const result = await client.query(`SELECT * FROM tbl_bill_details`);
    return result.rows || [];
  } catch (err) {

    throw new Error(err.message);
  }
};

module.exports.createbilling = async (data) => {

  const client = await pool.connect();

  try {
    const { cusid, billamt, creditamt, totalamt, uid, items } = data;

    await client.query("BEGIN");

    const billResult = await client.query(
      `INSERT INTO tbl_bill
       (bi_cusid, bi_bill_amt, bi_bill_credit_amt, bi_total_amt, bi_createdby)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING biid`,
      [cusid, billamt, creditamt, totalamt, uid]
    );

    const biid = billResult.rows[0].biid;

    for (let item of items) {
      await client.query(
        `INSERT INTO tbl_bill_details
         (bid_biid, bid_frid, bid_qty, bid_amt)
         VALUES ($1,$2,$3,$4)`,
        [biid, item.frid, item.qty, item.amt]
      );
    }

    await client.query("COMMIT");

    return {
      message: "Bill created successfully",
      billId: biid
    };

  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};



// {
//   "cusid": 3,
//   "billamt": 1000,
//   "creditamt": 200,
//   "totalamt": 800,
//   "uid": 1,
//   "items": [
//     { "frid": 1, "qty": 2, "amt": 240 },
//     { "frid": 2, "qty": 1, "amt": 90 }
//   ]
// }