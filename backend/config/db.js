require('dotenv').config();
const mongoose = require('mongoose');

const ConnectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/food');

    console.log("MongoDB is Connected");
  } catch (error) {
    console.log("MongoDB is disconnected", error);
  }
};

module.exports = ConnectDB;