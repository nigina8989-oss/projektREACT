import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Cars from './pages/Cars'
import { Create } from './pages/Create'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout />} >
          <Route path='/' element={<Cars />}/>
          <Route path='/create' element={<Create />}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App
