/****************************
 Developed by : Trio-S Developer
 File    : connection.js 
 Date    : 07-07-2023
 Purpose : Database connection
 * ********************** */
//PROD Database Connection
const connectionString ={
  user: 'postgres',
  host: '172.16.1.200',
  database: 'dbRegistration',
  password: 'postgres',
  port: 5432,
}

module.exports = connectionString;