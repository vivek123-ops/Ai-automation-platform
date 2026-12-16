import firebase from "../config/firebase.js";
import { getAuth } from "firebase-admin/auth";
import User from "../Module/user.model.js";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({
        message: "Token not found",
      });
    }
    const decode = getAuth(firebase).verifyIdToken(token);
    const user = User.findOneAndUpdate(
      { firebaseId: decode.uid },
      {
        $set: {
          name: decode.name,
          email: decode.email,
          profileImage: decode.profileImage,
        },
        $setOnInsert: {
          firebaseId: decode.uid,
        },
      },
      {
        upsert: true,
        returnDocument: "after",
      },
    );
    const jwtToken = await jwt.sign(
      { userId: user._id },
      process.env.jwt_secrete,
      {
        expiresIn: "7d",
      },
    );
    res.cookie("token", jwtToken, {
      httpOnly: "true",
      secure: "false",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      message: "error found login controller",
    });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: "true",
      secure: "false",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      message: "user logout successful",
    });
  } catch (error) {
    res.status(500).json({
      message: "error found logout controller",
    });
  }
};

export const mydata = async (req, res) => {
  try {
    const user = req.user;
    return res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: "error found mydata controller",
    });
  }
};
