
import { useEffect } from "react";
import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import axios from "axios";

const Home = () => {
  const [posts, setPosts] = useState([]);

  const cat = useLocation().search;


  useEffect(() => {
    const fetchData = async () =>{
      try{
        const res = await axios.get(`http://localhost:8800/api/posts${cat}`);
        console.log("API 响应数据:", res.data); 
        setPosts(res.data);
      }catch(err){
        console.log(err)
      }
    }
    fetchData();
  }, [cat]);

  // const posts = [
  //   {
  //     id: 1,
  //     title: "第一篇文章标题",
  //     desc: "这是第一篇文章的描述信息，介绍了文章的大致内容。",
  //     img: "https://picsum.photos/seed/1/800/600",
  //   },
  //   {
  //     id: 2,
  //     title: "第二篇文章标题",
  //     desc: "这是第二篇文章的描述信息，详细阐述了相关主题。",
  //     img: "https://picsum.photos/seed/2/800/600",
  //   },
  //   {
  //     id: 3,
  //     title: "第三篇文章标题",
  //     desc: "这是第三篇文章的描述信息，深入探讨了某个话题。",
  //     img: "https://picsum.photos/seed/3/800/600",
  //   },
  //   {
  //     id: 4,
  //     title: "第四篇文章标题",
  //     desc: "这是第四篇文章的描述信息，深入探讨了某个话题。",
  //     img: "https://picsum.photos/seed/4/800/600",
  //   },
  // ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">博客</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-5px]"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={`../upload/${post.img}` || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <Link to={`/post/${post.id}`} className="no-underline">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3 hover:text-rose-600 transition-colors">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-gray-600 mb-4 line-clamp-2">{post.desc}</p>

                <div className="flex items-center justify-between">
                  <Link
                    to={`/post/${post.id}`}
                    className="inline-flex items-center px-4 py-2 bg-rose-600 text-white text-sm font-medium rounded-md hover:bg-rose-700 transition-colors duration-300"
                  >
                    阅读更多
                  </Link>

                  <span className="text-sm text-gray-500">{new Date().toLocaleDateString("zh-CN")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
