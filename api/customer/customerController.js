const customerMgmtService = require('../../service/customerService')

//List Unit Operation Module
module.exports.customerList = async (req, res) => {
  try {
    const data = await customerMgmtService.customerList();
    return res.status(200).json(data);   // return here
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

//create Unit Operation Module
module.exports.createcustomer = async (req, res) => {

  try {
      const data = req.body;
      const customer = await customerMgmtService.createcustomer(data);
      res.status(201).json({ message: "customer created", data: customer });
    } catch (err) {
      // console.error(err);
      res.status(500).json({ error: err.message });
    }
}

//create Unit Operation Module
module.exports.updatecustomer = async (req, res) => {

  try {
      const data = req.body;

      const customer = await customerMgmtService.updatecustomer(data);
     
      res.status(201).json({ message: "customer updated", data: customer });
    } catch (err) {
      // console.error(err);
      res.status(500).json({ error: err.message });
    }
}