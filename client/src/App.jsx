import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from './components/Navbar';
import BlogList from './components/Bloglist';
import Home from './pages/Home';
import Login from './pages/Login';
import Single from './pages/Single'; // 假设 Single 组件在这个路径
import Footer from './components/footer';
import Write from './pages/Write';
import Register from './pages/Register';
import { Outlet } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
const Layout = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

const routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
            path: "/post/:id",
            element: <Single />,
          },
        {
            path: "/write",
            element: <Write />,
          },
      ]
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },


    
   
  ]);

const App = () => {
    return (
        <div>
            <RouterProvider router={routers} />
        </div>
    );
};


export default App;