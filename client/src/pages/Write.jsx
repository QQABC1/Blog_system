import React, { useState } from 'react';
import Editor from 'react-simple-wysiwyg';
import axios from 'axios';
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";

const Write = () => {

  const state = useLocation().state;
  const [title, setTitle] = useState(state?.title||'');
  const [content, setContent] = useState(state?.desc||'');
  const [file, setFile] = useState(null);
  const [cat, setCat] = useState(state?.cat||"");

  const handleEditorChange = (e) => {
    setContent(e.target.value);
  };

  const navigate = useNavigate()
  const upload = async() => {
    try{
      const formData = new FormData();
      formData.append("file", file);
      const res = await axios.post("http://localhost:8800/api/upload", formData);
      console.log("上传成功，返回的文件名：", res.data);
      return res.data;
    }catch(err){
      console.log("上传失败的错误：", err); // 这里可能没打印详细错误
    }
  }
    const handleClick = async (e) => {
      e.preventDefault();
      const imgUrl = await upload();

      try {
        state
          ? await axios.put(`http://localhost:8800/api/posts/${state.id}`, 
            {
              title,
              desc: content,
              cat,
              img: file ? imgUrl : "",
            },
            { withCredentials: true } // 允许跨域携带凭证
          )
          : await axios.post(`http://localhost:8800/api/posts/`, {
              title,
              desc: content,
              cat,
              img: file ? imgUrl : "",
              date: moment(Date.now()).format("YYYY-MM-DD HH:mm:ss"),
            },
            { withCredentials: true } // 允许跨域携带凭证
          );
        console.log("请求成功，准备跳转");
        navigate("/");
      } catch (err) {
        console.log(err);
      }
    };

  return (
    <div className='bg-gray-50 py-8 px-4 min-h-screen'>
      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-6'>
        {/* Main Editor Section */}
        <div className='lg:flex-[3] bg-white rounded-xl shadow-sm overflow-hidden'>
          <div className='p-6 md:p-8'>
            <h1 className='text-2xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100'>
              创建新文章
            </h1>
            
            <div className='mb-6'>
              <input 
                type="text" 
                placeholder='文章标题' 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className='w-full px-4 py-3 text-xl font-medium border-b-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors'
              />
            </div>
            
            <div className='editorContainer mb-6 border border-gray-200 rounded-lg overflow-hidden'>
              <Editor 
                value={content} 
                onChange={handleEditorChange}
                containerProps={{
                  style: { 
                    height: '400px',
                    minHeight: '400px'
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Sidebar Menu */}
        <div className='lg:flex-1 space-y-6'>
          {/* Publish Section */}
          <div className='bg-white rounded-xl shadow-sm p-6'>
            <h2 className='text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100'>发布</h2>
            
            <div className='space-y-3 mb-4'>
              <div className='flex items-center text-sm'>
                <span className='font-medium text-gray-700 w-24'>状态：</span>
                <span className='text-gray-600'>草稿</span>
              </div>
              
              <div className='flex items-center text-sm'>
                <span className='font-medium text-gray-700 w-24'>可见性：</span>
                <span className='text-gray-600'>公开</span>
              </div>
            </div>
            
            <div className='mb-6'>
              <div className='relative mb-4'>
                <input 
                  type="file" 
                  id="file" 
                  className='hidden'
                  onChange={e => setFile(e.target.files[0])}
                />
                <label 
                  htmlFor='file'
                  className='flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer'
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  上传封面图片
                </label>
              </div>
            </div>
            
            <div className='flex flex-col sm:flex-row gap-3'>
              <button className='px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors'>
                保存为草稿
              </button>
              <button 
              className='px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors'
              onClick={handleClick}
              >
                发布文章
              </button>
            </div>
          </div>
        
          {/* Category Section */}
          <div className='bg-white rounded-xl shadow-sm p-6'>
            <h2 className='text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100'>分类</h2>
            
            <div className='grid grid-cols-2 gap-3'>
              <div className='flex items-center'>
                <input 
                  type="radio" 
                  name="cat" 
                  value="art" 
                  id="art"
                  className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300'
                  onChange={(e) => setCat(e.target.value)}
                  checked={cat === "art"} // 新增：当cat为"art"时选中
                />
                <label htmlFor='art' className='ml-2 text-sm font-medium text-gray-700'>艺术</label>
              </div>
              
              <div className='flex items-center'>
                <input 
                  type="radio" 
                  name="cat" 
                  value="science" 
                  id="science"
                  className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300'
                  onChange={(e) => setCat(e.target.value)}
                  checked={cat === "science"} // 新增：当cat为"science"时选中
                />
                <label htmlFor='science' className='ml-2 text-sm font-medium text-gray-700'>科学</label>
              </div>
              
              <div className='flex items-center'>
                <input 
                  type="radio" 
                  name="cat" 
                  value="technology" 
                  id="technology"
                  className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300'
                  onChange={(e) => setCat(e.target.value)}
                  checked={cat === "technology"} // 新增：当cat为"technology"时选中
                />
                <label htmlFor='technology' className='ml-2 text-sm font-medium text-gray-700'>技术</label>
              </div>
              
              <div className='flex items-center'>
                <input 
                  type="radio" 
                  name="cat" 
                  value="cinema" 
                  id="cinema"
                  className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300'
                  onChange={(e) => setCat(e.target.value)}
                  checked={cat === "cinema"} // 新增：当cat为"cinema"时选中
                />
                <label htmlFor='cinema' className='ml-2 text-sm font-medium text-gray-700'>电影</label>
              </div>
              
              <div className='flex items-center'>
                <input 
                  type="radio" 
                  name="cat" 
                  value="design" 
                  id="design"
                  className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300'
                  onChange={(e) => setCat(e.target.value)}
                  checked={cat === "design"} // 新增：当cat为"design"时选中
                />
                <label htmlFor='design' className='ml-2 text-sm font-medium text-gray-700'>设计</label>
              </div>
              
              <div className='flex items-center'>
                <input 
                  type="radio" 
                  name="cat" 
                  value="food" 
                  id="food"
                  className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300'
                  onChange={(e) => setCat(e.target.value)}
                  checked={cat === "food"} // 新增：当cat为"food"时选中
                />
                <label htmlFor='food' className='ml-2 text-sm font-medium text-gray-700'>美食</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Write;