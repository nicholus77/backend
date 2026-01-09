const Pl = require("../model/player_model");

const createPlayer = async (req, res) => {
  try {
    const player = await Pl.create(req.body);
    res.status(201).json(player);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};


  
const findPlayer = async(req,res)=>{
try {
  const toy = await Pl.find();
  res.status(201).json(toy);
    }catch(error){
      res.status(404).json({
        error:error.message
      })
    }
};



const updateplay = async (req, res) => {
  try {
    const updated = await play.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(202).json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



const deleteplay = async (req, res) => {
  try {
    const deleted = await Pl.findByIdAndDelete(req.params.id);


    res.status(200).json({
      message: "DELETE AAGIDUCHU!",
      data: deleted
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



module.exports = {createPlayer,findPlayer,updateplay,deleteplay};
