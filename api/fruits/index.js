const express = require('express');
const router = express.Router();
const joiSchemaValidation = require('../../middleware/joiSchemaValidation')
const fruitMgmtSchema = require('../../apiSchema/fruitsSchema')
const fruitController = require('./fruitsController')

//List sign up customers details
router.get('/fruitList',fruitController.fruitList);


//save sign up screen details
router.post('/createfruit',
joiSchemaValidation.validateBody(fruitMgmtSchema.createfruit),
fruitController.createfruit
);

//save sign up screen details
router.post('/updatefruit',
joiSchemaValidation.validateBody(fruitMgmtSchema.updatefruit),
fruitController.updatefruit
);


module.exports = router;