
import { db } from "../db.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // 检查用户是否已存在
    const [existingUsers] = await db.execute(
      "SELECT * FROM users WHERE email = ? OR username = ?",
      [email, username]
    );
    
    if (existingUsers.length > 0) {
      return res.status(409).json({ error: "用户已存在" });
    }
    
    // 生成盐并哈希密码
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);
    
    // 插入新用户
    const [result] = await db.execute(
      "INSERT INTO users (`username`, `email`, `password`) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );
    
    // 返回成功响应
    res.status(201).json({ 
      message: "用户注册成功",
      userId: result.insertId,
      username,
      email
    });
    
  } catch (err) {
    console.error("数据库错误:", err);
    
    // 针对特定错误类型的处理
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: "邮箱或用户名已被注册" });
    }
    
    res.status(500).json({ error: "服务器内部错误，请稍后再试" });
  }
};
export const login = async (req, res) => {
  try {
    // 查询用户
    const [users] = await db.execute(
      "SELECT * FROM users WHERE username = ?",
      [req.body.username]
    );

    // 检查用户是否存在
    if (users.length === 0) {
      return res.status(404).json({ error: "用户不存在" });
    }

    const user = users[0];
    
    // 验证密码
    const isPasswordValid = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({ error: "密码错误" });
    }

    // 生成 JWT Token
    const token = jwt.sign({ id: user.id }, "jwtkey");
    
    const { password: userPassword, ...other } = user;
    console.log("解构后的 other 对象:", other);
    
    // 设置 Cookie 和响应
    res.cookie( 'access_token', token,{   
      httpOnly: true,
      sameSite: 'none',    // 添加与 logout 一致的选项
      secure: true         // 添加与 logout 一致的选项 
      })
      .status(200)
      .json({
        message: "登录成功",
        user: other, // 这里引用的 other 必须在前面正确定义
        token
      });
    
  } catch (err) {
    console.error("登录错误:", err);
    res.status(500).json({ error: "服务器内部错误，请稍后再试" });
  }
};
export const logout = (req, res) => {
    res.clearCookie("access_token",{
      httpOnly: true,
      sameSite:"none",
      secure: true
    }).status(200).json("user has been logged out.")
}