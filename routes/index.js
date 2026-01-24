/****************************
 Developed by : Trio-S Developer
 File    : index.js 
 Date    : 14-08-2023
 Purpose : Routing
 * ********************** */

var express = require('express');
const bodyParser = require('body-parser'); 
const Router = require('./router_enum');

module.exports = app => {
  app.use(Router.RouterEnum.registration, require('../api/registration'));
  app.use(express.static('images/pdf')); 
  app.use(express.static('images')); 
}

const app = express();
app.use(express.json());
app.use(express.static(__dirname + 'images'));

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true,
  limit: '500mb',
parameterLimit: 10000000 }))

// parse application/json
app.use(bodyParser.json({
  limit: '500mb',
  parameterLimit: 10000000
  }));

