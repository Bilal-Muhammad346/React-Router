import { StrictMode } from 'react'
import React from 'react'
import ReactDom from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Route,Routerprovider,createBrowserRouter,createRoutesFromElements} from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import User from './User.jsx'
import Github,{githubInfoLoader} from './GitHub.jsx'

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
       <Route path='' element={<Home />} />
       <Route path='about' element={<About />} />
       <Route path='contact' element={<Contact />} />
       <Route path='user/:userid' element={<User />} />
       <Route 
       loader={githubInfoLoader}
       path='github'
       element={<Github />} />
    </Route>

  )
)

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Routerprovider router={router} />
  </React.StrictMode>,
)
