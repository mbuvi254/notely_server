// userRoutes.ts
import express from "express";
// import { getAllUsers, getUser, updateUser, deleteUser} from '../services/userServices.js';
import { getUserProfile, updateUserProfile, } from "../controllers/userController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
const userRouter = express.Router();
// User Profile
//userRouter.get('/', verifyToken, getUserProfile);
userRouter.patch("/", verifyToken, updateUserProfile);
// User Profile
userRouter.get("/", verifyToken, getUserProfile);
export default userRouter;
//# sourceMappingURL=usersRoutes.js.map