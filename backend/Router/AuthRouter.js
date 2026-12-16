import express from "express";
import { login, logout, mydata } from "../controller/authController.js";
import { checkLogin } from "../middleware/checkLogin.js";
const auth = express.Router();

auth.post("/login", login);
auth.post("/logout", logout);
auth.get("/mydata", checkLogin, mydata);

export default auth;
