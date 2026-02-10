import express from "express";
import { getUsersData, addUser } from "../../models/user.js";

const userRoute = express.Router();

userRoute.get("/", getUsersData);
userRoute.post("/", addUser);

export default userRoute;
