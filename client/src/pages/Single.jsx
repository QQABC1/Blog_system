import { Link, useLocation, useNavigate } from "react-router-dom"
import Delete from "../assets/delete.png"
import Edit from "../assets/edit.png"
import Menu from "../components/Menu"
import { useContext, useState, useEffect} from "react"
import { AuthContext } from "../context/authContext"
import axios from "axios"

const Single = () => {
  const [post, setPost] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const postId = location.pathname.split("/")[2];

  const {currentUser} = useContext(AuthContext)
//计算日期
  const formattedDate = (() => {
  const date = new Date(post.date);
  date.setUTCHours(date.getUTCHours() + 8);
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
})();


  useEffect(() => {
    const fetchData = async () =>{
      try{
        const res = await axios.get(`http://localhost:8800/api/posts/${postId}`);
        console.log(currentUser); 
        console.log("API 响应数据:", res.data); 
        setPost(res.data);
      }catch(err){
        console.log(err)
      }
    }
    fetchData();
  }, [postId]);
const handleDelete = async () => {
  console.log("开始删除，postId：", postId); // 步骤1：确认触发
  try {
    const res = await axios.delete(
      `http://localhost:8800/api/posts/${postId}`,
      { withCredentials: true }
    );
    console.log("响应状态码：", res.status); // 步骤2：确认状态码是 200
    console.log("响应数据：", res.data); // 步骤3：确认收到"删除成功"
    navigate("/"); // 此时会正常跳转
  } catch (err) {
    console.log("删除失败：", err.response?.data || err.message);
  }
};


  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col lg:flex-row gap-8">
      {/* Content Section */}
      <div className="flex-[5] bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Main Image */}
        <div className="w-full h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden">
          <img
            src={post?.img}
            alt="Spring landscape"
            className="w-full h-full object-cover"
          />
        </div>

        {/* User and Edit Section */}
        <div className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            {/* User Info */}
            <div className="flex items-center gap-3">
              { post.userImg && <img
                src={post.userImg}
                alt="User avatar"
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
              />}
              <div>
                <span className="font-medium text-gray-800 block">{post.username}</span>
                <p className="text-gray-500 text-sm">
                  {formattedDate}
                </p>
              </div>
            </div>

            {/* Edit/Delete Buttons */}
            {currentUser.user.username == post.username && <div className="flex items-center gap-5">
              <Link
                to={`/write?edit=2`}
                className="p-4 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                state={post}
              >
                <img src={Edit || "/placeholder.svg"} alt="Edit" className="w-8 h-8" />
              </Link>
              <button
              className="p-4 rounded-full bg-gray-100 hover:bg-red-100 transition-colors duration-200"
              onClick={handleDelete}
              >
                <img src={Delete || "/placeholder.svg"} alt="Delete" className="w-8 h-8" />
              </button>
            </div>}
          </div> 

          {/* Article Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">{post.title}</h1>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            {post.desc}
          </div>
        </div>
      </div>
     {/* Menu Section */}
     <div className="flex-[2]">
        <Menu cat = {post.cat}/>
      </div>
    </div>
  )
}

export default Single
