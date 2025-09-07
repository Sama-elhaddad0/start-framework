import React from 'react'
import Home from './pages/Home';
import About from './pages/About.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Contact from './pages/Contact.jsx';
import Navbar from './component/Navbar.jsx';
import Footer from './component/Footer';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { createHashRouter } from 'react-router-dom';
import Layout from './pages/Layout.jsx';

function App() {
  const router=createHashRouter([
    {path:'/',element:<Layout/>,children:[
    {index:true,element:<Home/>},
    {path:'about',element:<About/>},
    {path:'portfolio',element:<Portfolio/>},
    {path:'contact',element:<Contact/>},
    {path:'*',element:<div>404 Not Found</div>}
    ]
    }
  ])
  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App

