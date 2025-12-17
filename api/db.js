// db.js
import mysql from 'mysql2/promise'; // 导入 promise 版本（推荐）

export const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '123456',
  database: 'blog',
});