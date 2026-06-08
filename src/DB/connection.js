import mongoose from "mongoose";

export const DBConnection = async () => {
  return await mongoose
    .connect(`mongodb://localhost:27017/mongoose_app`)
    .then(() => {
      console.log("db connected successfully");
    })
    .catch((err) => console.log("failed to connect", err));
};
