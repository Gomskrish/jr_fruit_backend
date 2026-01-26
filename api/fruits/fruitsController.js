const FruitsMgmtService = require('../../service/fruitsService')
var createdId
//List Unit Operation Module
module.exports.listDetails = async (req, res) => {
  try {
    const data = await FruitsMgmtService.listDetails(); // No req.body
    console.log('listDetails')
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

