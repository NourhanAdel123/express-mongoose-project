import express from "express";
import userRouter from "./src/Modules/user/user.router.js";
import { DBConnection } from "./src/DB/connection.js";

const app = express();
app.use(express.json());
DBConnection();
app.use("/user", userRouter);

app.listen(2000, () => {
  console.log("server is running");
});
