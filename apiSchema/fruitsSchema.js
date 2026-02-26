const Joi = require('@hapi/joi');


// list Unit Operation Schema
module.exports.customerList = Joi.object().keys({ });

module.exports.createfruit = Joi.object().keys({
    fr_tname: Joi.string().required(),
    fr_ename: Joi.string().required(),
    fr_price: Joi.number().required(),
    fr_stsid: Joi.number().required(),
    fr_maker: Joi.number().required(),
    fr_checker: Joi.number().allow(null)
 });


 module.exports.updatefruit = Joi.object().keys({
    fr_tname: Joi.string().required(),
    fr_ename: Joi.string().required(),
    fr_price: Joi.number().required(),
    fr_stsid: Joi.number().required(),
    fr_maker: Joi.number().required(),
    fr_checker: Joi.number().allow(null),
    frid:Joi.number().required()
 });



