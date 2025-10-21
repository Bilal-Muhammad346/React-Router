import React from 'react'
import {Header} from './Header'
import Footer from './Footer'
import Home from './Home'
import {outlet} from 'reacter-router-dom'


export default function Layout() {
  return (
    <>
      <Header />
      <outlet />
      <footer />
    </>
  )
}
