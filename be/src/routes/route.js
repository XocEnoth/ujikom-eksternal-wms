import authRoute from "./auth/authRoute.js";
import sessionRoute from "./auth/sessionRoute.js";
import warehouseRoute from "./warehouse/warehouseRoute.js";
import userRoute from "./user/userRoute.js";

export default function route(app) {
    app.use("/api/auth", authRoute);
    app.use("/api/session", sessionRoute);
    app.use("/api/warehouse", warehouseRoute);
    app.use("/api/users", userRoute);
}
