const express = require('express');
const router = express.Router();
const joiSchemaValidation = require('../../middleware/joiSchemaValidation')
const customerMgmtSchema = require('../../apiSchema/customerSchema')
const customerController = require('./customerController')

//List sign up customers details
router.get('/customerList',customerController.customerList);

router.post('/createcustomer',
joiSchemaValidation.validateBody(customerMgmtSchema.createcustomer),
customerController.createcustomer
);

router.post('/updatecustomer',
joiSchemaValidation.validateBody(customerMgmtSchema.updatecustomer),
customerController.updatecustomer
);


module.exports = router;