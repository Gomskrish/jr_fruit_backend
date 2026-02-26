const express = require('express');
const router = express.Router();
const joiSchemaValidation = require('../../middleware/joiSchemaValidation')
const billingMgmtSchema = require('../../apiSchema/billingSchema')
const billingController = require('./billingController')

//List sign up customers details
router.get('/billList',billingController.billList);

router.get('/billdetailsList',billingController.billdetailsList);


router.post('/createbilling',
joiSchemaValidation.validateBody(billingMgmtSchema.createbilling),
billingController.createbilling
);

module.exports = router;
