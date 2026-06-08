//create collection

import mongoose, { Schema } from "mongoose";

const userShcema = new Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    age: Number,
    gender: {
      type: String,
      enum: ["Male", "Female", "not specified"],
      defualt: "not specified",
    },
  },
  {
    timestamps: true,
  },
);

export const user_model = mongoose.model(`User`, userShcema);
