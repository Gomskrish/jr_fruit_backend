const billingMgmtService = require('../../service/billingService')

//List Unit Operation Module
module.exports.billList = async (req, res) => {
  try {
    const data = await billingMgmtService.billList();
    return res.status(200).json(data);   // return here
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports.billdetailsList = async (req, res) => {
  try {
    const data = await billingMgmtService.billdetailsList();
    return res.status(200).json(data);   // return here
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};


module.exports.createbilling = async (req, res) => {

  try {
      const data = req.body;
      const customer = await billingMgmtService.createbilling(data);
      res.status(201).json({ message: "customer created", data: customer });
    } catch (err) {
      // console.error(err);
      res.status(500).json({ error: err.message });
    }
}