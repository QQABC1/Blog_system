import express from "express"
import postRoutes from "./routes/posts.js"
import userRoutes from "./routes/users.js"
import authRoutes from "./routes/auth.js"
import cors from "cors";
import cookieParser from "cookie-parser";
import multer from "multer";


const app = express()
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true // 允许携带 Cookie
}));
app.use(express.json());
app.use(cookieParser())
// // 确保目录存在

// 配置multer的磁盘存储引擎，用于自定义文件存储位置和命名规则
const storage = multer.diskStorage({
  // 设置文件存储路径（相对于当前服务器脚本目录）
  destination: function (req, file, cb) {
    // 第二个参数指定文件存储目录，这里是服务器目录上级的client/public/upload目录
    // 注意：需要确保该目录存在且有写入权限
     cb(null, "../client/public/upload");
  },
  // 设置上传后的文件名
  filename: function (req, file, cb) {
    // 使用时间戳+原始文件名的组合，避免文件名冲突
    // 例如：1699934520123example.jpg
    cb(null, Date.now() + file.originalname);
  },
});

// 创建multer实例并应用上面的存储配置
const upload = multer({ storage });

// 定义处理文件上传的API接口
app.post("/api/upload", upload.single("file"), function (req, res) {
  // upload.single("file") 中间件会处理名为"file"的上传字段
  // 处理成功后，req.file会包含上传文件的元信息
  const file = req.file;
  
  // 返回上传后的文件名给客户端
  // 客户端可以通过类似 /upload/1699934520123example.jpg 的路径访问文件
  res.status(200).json(file.filename);
});

app.use('/upload', express.static('upload'));
app.use("/api/posts", postRoutes)
app.use("/api/users", userRoutes)
app.use("/api/auth", authRoutes)


app.listen(8800, ()=> {
    console.log("connected")
})
