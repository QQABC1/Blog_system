import { db } from "../db.js";
import jwt from "jsonwebtoken"
/**
 * 获取博客文章列表的API接口
 * 支持通过分类参数筛选文章
 * @param {Object} req - Express请求对象，包含客户端请求信息
 * @param {Object} res - Express响应对象，用于返回数据给客户端
 */
export const getPosts = async (req, res) => {
  try {
    // console.log("请求方法:", req.method);
    // console.log("请求URL:", req.url);
    // console.log("查询参数:", req.query);
    // console.log("请求头:", req.headers);
        
    // 从URL查询参数中获取分类信息（例如: ?cat=技术）
    const cat = req.query.cat;
    
    // 初始化SQL查询语句和参数
    let query;
    let params = []; // 默认空数组，避免SQL注入
    
    // 根据是否有分类参数决定查询逻辑
    if (cat) {
      // 有分类参数时，查询指定分类的文章
      query = "SELECT * FROM posts WHERE cat = ?";
      params = [cat]; // 将分类值作为参数传递，避免SQL注入
    } else {
      // 无分类参数时，查询所有文章
      query = "SELECT * FROM posts";
    }
    
    // 执行SQL查询（db.execute是Promise风格的数据库操作）
    // [data] 是解构赋值，获取查询结果的第一部分（即数据行）
    const [data] = await db.execute(query, params);
    
    // 返回成功响应，状态码200表示成功，data是查询到的文章数据
    return res.status(200).json(data);
  } catch (err) {
    // 捕获并处理数据库查询过程中的错误
    console.error('数据库查询错误:', err);
    
    // 返回错误响应，状态码500表示服务器内部错误
    return res.status(500).json({ error: '数据库查询失败' });
  }
};

export const addPost = (req, res) => {
  const token = req.cookies.access_token;
  if (!token) return res.status(401).json("Not authenticated!");

  jwt.verify(token, "jwtkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    const q =
      "INSERT INTO posts(`title`, `desc`, `img`, `cat`, `date`,`uid`) VALUES (?)";

    const values = [
      req.body.title,
      req.body.desc,
      req.body.img,
      req.body.cat,
      req.body.date,
      userInfo.id,
    ];

    db.query(q, [values], (err, data) => {
      if (err) return res.status(500).json(err);
      return res.json("Post has been created.");
    });
  });
       // 无论如何，最后一定要返回响应
      return res.status(200).json("添加成功"); 
};

export const getPost = async (req, res) => {
  try {
    const q = "SELECT p.id, `username`, `title`, `desc`, p.img, u.img AS userImg, `cat`, `date` FROM users u JOIN posts p ON p.uid = u.id WHERE p.id = ?";
    
    // 修正变量名不匹配问题
    const [data] = await db.execute(q, [req.params.id]);
    
    // 检查是否查询到数据
    if (data.length === 0) {
      return res.status(404).json({ error: '文章不存在' });
    }
    
    return res.status(200).json(data[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: '数据库查询失败' });
  }
};

export const deletePost = (req, res) => {
  try { // 包裹所有逻辑，捕获意外错误
    const token = req.cookies.access_token;
    if (!token) return res.status(401).json("未验证");

    jwt.verify(token, "jwtkey", (err, UserInfo) => {
      if (err) return res.status(403).json("token 无效");

      const postId = req.params.id;
      const q = "DELETE FROM posts WHERE id = ? AND uid = ?";
    db.query(q, [postId, UserInfo.id], (err, data) => {
      if (err) {
        console.error("数据库错误:", err);
        return res.status(500).json("服务器内部错误"); // 必须返回
      }
      if (data.affectedRows === 0) {
        return res.status(403).json("无权限删除"); // 必须返回
      }
        // 无论如何，最后一定要返回响应
        return res.status(200).json("删除成功"); 
});
    });
     return res.status(200).json("删除成功"); 
  } catch (globalErr) {
    // 捕获所有未预料的错误，确保返回响应
    console.error("deletePost 全局错误：", globalErr);
    return res.status(500).json("服务器内部错误");
  }
};

export const updatePost = (req, res) => {
  const token = req.cookies.access_token;
  if (!token) return res.status(401).json("Not authenticated!");

  jwt.verify(token, "jwtkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    const postId = req.params.id;
    const q =
      "UPDATE posts SET `title`=?,`desc`=?,`img`=?,`cat`=? WHERE `id` = ? AND `uid` = ?";

    const values = [req.body.title, req.body.desc, req.body.img, req.body.cat];

    db.query(q, [...values, postId, userInfo.id], (err, data) => {
      if (err) return res.status(500).json(err);
      return res.json("Post has been updated.");
    });
  });
         // 无论如何，最后一定要返回响应
      return res.status(200).json("更新成功"); 
};

