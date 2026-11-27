const mongoose = require("mongoose");
async function connectDB() {
  if (!process.env.MONGO_URI) { console.warn("MONGO_URI is not set; contact persistence is disabled."); return false; }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
  return true;
}
module.exports = connectDB;
