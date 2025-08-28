const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"] },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    age: { type: Number, required: [true, "Age is required"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);

// required: true → field dena lazmi hai.

// required: [true, "Name is required"] → lazmi + custom error message.

// Agar name na diya → "Name is required" error return hoga.

// Ye user-friendly error messages ke liye use hota hai.
