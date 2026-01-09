const Xpres = require("express");
const mon = require("mongoose");
const pR = require("./router/player_route");
const Pl = require("./model/player_model");

const apk = Xpres();

apk.use(Xpres.json());
apk.use("/link", pR);

mon.connect("mongodb://127.0.0.1:27017/nick")
.then(() => console.log("CONNECTS !"))
.catch(err => console.error(err));



const getstd = async (req, res) => {
  try {
    const player = await Pl.find();
    res.status(200).json({
      message: "VANTHURUCHUU DATA !",
      data: player
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};




const updplay = async (req, res) => {
  try {
    const up_date = await Pl.updateOne(  
      
             { _id: req.params.id},
            {new:true});
       res.status(200).json({
      message: " DATA ADD ACHU  !",
      data: up_date
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }   
};















apk.put("/update",updplay)
apk.get("/find", getstd);


apk.listen(9000, () => {
  console.log("server aagthu !");
});
