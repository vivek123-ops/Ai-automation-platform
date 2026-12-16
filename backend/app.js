import express from "express";
import dotenv from "dotenv";
import connected_Db from "./config/db.js";
import auth from "./Router/AuthRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use("/api", auth);

const startServer = async () => {
  try {
    await connected_Db();
    app.listen("3000", () => {
      console.log("server is starting.....");
    });
  } catch (error) {
    console.log("error found startServer");
  }
};

startServer();
