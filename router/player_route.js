const Xpres = require("express");
const route = Xpres.Router();

const { createPlayer , findPlayer,updateplay, deleteplay} = require("../controller/player_control");


route.post("/create", createPlayer);
route.get("/get", findPlayer);
route.put("/update/:id", updateplay);
route.delete("/update/:id", deleteplay);

module.exports = route;
