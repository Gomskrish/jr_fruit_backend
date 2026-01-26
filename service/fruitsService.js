const connectionString = require("../database/connection");
const commonService = require("../api/commonService");
const constants = require("../constants");
const { Client } = require("pg");

const clientConnection = {
  user: connectionString.user,
  host: connectionString.host,
  database: connectionString.database,
  password: connectionString.password,
  port: connectionString.port,
};

//list Signup details 
// module.exports.listDetails = async (req) => {
//   const client = new Client(clientConnection);
//   await client.connect();
//   try {
//       if (req.jwtToken) {
//           const decoded = await commonService.jwtVerify(req.jwtToken);
//           if (decoded) {
//               const listUnit = await client.query(`SELECT *  FROM tbl_fruits;`);
//               if (client) {
//                   client.end();
//               }
//               let listUnitArray = listUnit && listUnit.rows ? listUnit.rows : [];
//               if (listUnitArray) {
//                   return listUnitArray;
//               }
//               else {
//                   return '';
//               }
//           }
//           else {
//               if (client) { client.end(); }
//           }
//       } else {
//           if (client) { client.end(); }
//           throw new Error(constants.userMessage.TOKEN_MISSING);
//       }
//   } catch (error) {
//       if (client) { client.end(); }
//       throw new Error(error);
//   }
//   finally {
//       if (client) { client.end(); }// always close the resource
//   }
// }
module.exports.listDetails = async () => {
  const client = new Client(clientConnection);
  await client.connect();

  try {
    const result = await client.query(`SELECT * FROM tbl_fruits;`);
    return result.rows || [];
  } catch (err) {
    throw new Error(err.message);
  } finally {
    await client.end();
  }
};