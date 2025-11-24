import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Add from './pages/Add'
import Edit from './pages/Edit'
import Detail from './pages/Detail'

export default function App(){
  return (
    <div className="container">
      <header>
        <h1>Product Manager</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/add">Add Product</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/products/:id" element={<Detail/>} />
          <Route path="/add" element={<Add/>} />
          <Route path="/edit/:id" element={<Edit/>} />
        </Routes>
      </main>
    </div>
  )
}
