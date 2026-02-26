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


module.exports.customerList = async () => {
  const client = new Pool(clientConnection);
  try {
    
    const result = await client.query(`SELECT * FROM tbl_customers`);
    return result.rows || [];
  } catch (err) {

    throw new Error(err.message);
  }
};

module.exports.createcustomer = async (data) => {

   const client = new Pool(clientConnection);
  
  try {
   
    const {
      customer_name
    } = data;

    if ( !customer_name == null) {
      throw new Error("Required fields missing");
    }

      const result = await client.query(
      `INSERT INTO tbl_customers
       (customer_name, created_at)
       VALUES ($1,NOW())
       RETURNING *`,
      [
        customer_name
      ]
    );

    return result.rows[0];
   
  } catch (err) {
    console.error("Service Error:", err);
    throw err;
  }
};


module.exports.updatecustomer = async (data) => {

   const client = new Pool(clientConnection);
  try {
    const {
      customer_id,
      customer_name
    } = data;

    if (!customer_id) throw new Error("Customer ID (frid) is required");
    if (!customer_name   == null) {
      throw new Error("Required fields missing");
    }

    const result = await client.query(
      `UPDATE tbl_customers
       SET
         customer_name = $1,
          updated_at = NOW()
       WHERE customer_id = $2
       RETURNING *`,
      [
        customer_name,
        customer_id
        
      ]
    );

    if (result.rowCount === 0) {
      throw new Error("customer not found");
    }

    return result.rows[0];

  } catch (err) {
    console.error("Update customer Service Error:", err.message);
    throw err;
  }
};