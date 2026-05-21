const mongoose = require("mongoose");

async function conenctMongoose(url){
  return mongoose.connect(url)
}

module.exports = {conenctMongoose}