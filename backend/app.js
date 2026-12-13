import express from "express";
import dotenv from "dotenv";
import connected_Db from "./Database/db.js";
dotenv.config();

const app = express();
const startServer = async () => {
  try {
    await connected_Db();
    app.listen("3000", () => {
      console.log("server is starting.. ");
    });
  } catch (error) {
    console.log("error found startServer");
  }
};

startServer();
