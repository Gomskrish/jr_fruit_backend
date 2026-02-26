const Joi = require('@hapi/joi');

module.exports.createbilling = Joi.object().keys({
  cusid: Joi.number().required(),
  billamt: Joi.number().required(),
  creditamt: Joi.number().required(),
  totalamt: Joi.number().required(),
  uid:Joi.number().required(),
  items: Joi.array().items(
    Joi.object({
      frid: Joi.number().required(),
      qty: Joi.number().required(),
      amt: Joi.number().required()
    })
  ).required()
});