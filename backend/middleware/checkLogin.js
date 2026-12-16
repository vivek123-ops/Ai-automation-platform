import jwt, { decode } from "jsonwebtoken";
import User from "../Module/user.model.js";

export const checkLogin = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(404).json({
        message: "your not login",
      });
    }
    const decoded = jwt.verify(token, process.env.jwt_secrete);
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "error found checkLogin middleware",
    });
  }
};
