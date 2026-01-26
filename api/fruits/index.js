const express = require('express');
const router = express.Router();
const joiSchemaValidation = require('../../middleware/joiSchemaValidation')
const fruitsMgmtSchema = require('../../apiSchema/fruitsSchema')
const fruitsController = require('./fruitsController')

//List sign up customers details
router.get('/listDetails',
joiSchemaValidation.validateBody(fruitsMgmtSchema.listDetails),
fruitsController.listDetails
);




module.exports = router;