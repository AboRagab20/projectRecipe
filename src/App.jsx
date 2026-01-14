import { useState } from 'react'

import './App.css'
import Footer from './Component/Footer/Footer'
import Navbar from './Component/Navbar/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout/Layout'
import HomePage from './Pages/HomePage'
import RecipePage from './Pages/RecipePage'
import { HeroUIProvider } from '@heroui/react'


let routers= createBrowserRouter([
  {path:'',element:<Layout/>,children:[
    {index:true,element:<HomePage/>},
    { path: "recipepage/:id", element: <RecipePage /> }
  ]}
],{basename: "/projectRecipe",})

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <HeroUIProvider>
      <RouterProvider router={routers}></RouterProvider>
     </HeroUIProvider>
    </>
  )
}

export default App


