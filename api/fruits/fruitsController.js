const FruitMgmtService = require('../../service/fruitsService')
var createdId
//List Unit Operation Module
module.exports.fruitList = async (req, res) => {
  try {
    const data = await FruitMgmtService.fruitList();
    return res.status(200).json(data);   // return here
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

//create Unit Operation Module
module.exports.createfruit = async (req, res) => {
  
  try {
      const data = req.body;
      const fruit = await FruitMgmtService.createfruit(data);
      res.status(201).json({ message: "Fruit added", data: fruit });
    } catch (err) {
      // console.error(err);
      res.status(500).json({ error: err.message });
    }
}

//create Unit Operation Module
module.exports.updatefruit = async (req, res) => {
  
  try {
      const data = req.body;
      const fruit = await FruitMgmtService.updatefruit(data);
      res.status(201).json({ message: "Fruit updated", data: fruit });
    } catch (err) {
      // console.error(err);
      res.status(500).json({ error: err.message });
    }
}
