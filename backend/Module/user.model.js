import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // stored a firebase id
    firebaseId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
    },
    profileImage: {
      type: String,
      required: false,
      default: "",
    },
  },
  { timestamps: trur },
);

const User = mongoose.model("userSchema", userSchema);

export default User;
