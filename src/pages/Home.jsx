import React from 'react'
import Login from '../components/login/Login'
import Audi from '../components/audi/Audi'
import Bmw from '../components/bmw/Bmw'
import Mercedes from '../components/mercedes/Mercedes'

const Home = () => {
  return (
    <div>
      <Login/>
      

      <Audi/>
      <Bmw/>
      <Mercedes/>
    </div>
  )
}

export default Home
