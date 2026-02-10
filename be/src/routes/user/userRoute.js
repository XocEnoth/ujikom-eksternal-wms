import express from "express";
import {
    getUsersData,
    addUser,
    getDataUserEdit,
    editUser,
    deleteUser,
} from "../../models/user.js";

const userRoute = express.Router();

userRoute.get("/", getUsersData);
userRoute.post("/", addUser);
userRoute.get("/:id", getDataUserEdit);
userRoute.put("/:id", editUser);
userRoute.delete("/:id", deleteUser);

export default userRoute;
