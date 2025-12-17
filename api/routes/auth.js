import express from "express"
import { login, register,logout } from "../controllers/auth.js";
//创建路由
const router = express.Router();

router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout)
export default router