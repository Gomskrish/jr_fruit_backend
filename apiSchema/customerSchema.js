const Joi = require('@hapi/joi');


module.exports.createcustomer = Joi.object().keys({
    customer_name: Joi.string().required()
});

module.exports.updatecustomer = Joi.object().keys({
    customer_id :Joi.number().required(),
    customer_name: Joi.string().required()
});

