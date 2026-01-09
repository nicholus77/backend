const mon= require("mongoose");

const pSchema = new mon.Schema({
   name:        { type: String, required: true },
  team:        { type: String, required: true },
  age:         { type: Number },
  role:        { type: String, enum: ["Batsman", "Bowler", "All-Rounder", "Wicket-Keeper"] },
  matches:     { type: Number, default: 0 },
  runs:        { type: Number, required: true },
  wickets:     { type: Number, default: 0 },
  strikeRate:  { type: Number },
  average:     { type: Number },
  highestScore:{ type: Number },
  centuries:   { type: Number, default: 0 },
  halfCenturies:{ type: Number, default: 0 },
  country:     { type: String },
  isCaptain:   { type: Boolean, default: false },
  isActive:    { type: Boolean, default: true },
  createdAt:   { type: Date, default: Date.now }



});

module.exports = mon.model("Player", pSchema);

