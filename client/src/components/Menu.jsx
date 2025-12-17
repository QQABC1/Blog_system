import React from 'react';
import { Link } from 'react-router-dom';
import { useContext, useState, useEffect} from "react"
import axios from 'axios';
const Menu = ({cat}) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () =>{
      try{
        const res = await axios.get(`http://localhost:8800/api/posts/?cat=${cat}`);
        console.log("API 响应数据:", res.data); 
        setPosts(res.data);
      }catch(err){
        console.log(err)
      }
    }
    fetchData();
  }, [cat]);

    // const posts = [
    //     {
    //       id: 1,
    //       title: "第一篇文章标题",
    //       desc: "这是第一篇文章的描述信息，介绍了文章的大致内容。",
    //       img: "https://picsum.photos/seed/1/800/600",
    //     },
    //     {
    //       id: 2,
    //       title: "第二篇文章标题",
    //       desc: "这是第二篇文章的描述信息，详细阐述了相关主题。",
    //       img: "https://picsum.photos/seed/2/800/600",
    //     },
    //     {
    //       id: 3,
    //       title: "第三篇文章标题",
    //       desc: "这是第三篇文章的描述信息，深入探讨了某个话题。",
    //       img: "https://picsum.photos/seed/3/800/600",
    //     },
    //     {
    //       id: 4,
    //       title: "第四篇文章标题",
    //       desc: "这是第四篇文章的描述信息，深入探讨了某个话题。",
    //       img: "https://picsum.photos/seed/4/800/600",
    //     },
    // ];

  return (
    <div className='menu bg-white rounded-xl shadow-sm p-6'>
      <div className='content'>
        <h1 className='text-xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100'>其他您可能喜欢的文章</h1>
        <div className='space-y-6'>
          {posts.map((post) => (
            <div className='post flex flex-col gap-2 group' key={post.id}>
              <div className='h-40 overflow-hidden rounded-lg'>
                <img 
                  src={post.img || "/placeholder.svg"} 
                  alt={post.title}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                />
              </div>
              <h2 className='text-base font-medium text-gray-800 group-hover:text-blue-600 transition-colors'>
                {post.title}
              </h2>
              <Link to={`/post/${post.id}`}>
                <button className='text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors'>
                  阅读更多
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;