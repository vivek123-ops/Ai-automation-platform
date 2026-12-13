import mongoose from "mongoose";
const connected_Db = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB);
    console.log("database connected succesful");
  } catch (error) {
    console.log("error found Db connection", error);
  }
};

export default connected_Db;
