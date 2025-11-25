import React from 'react'
import Navigate from './Navigate'
import { BrowserRouter, Route, Routes } from 'react-router'
// pages 
import About from './pages/About'
import Home from './pages/Home'
import Movie from './pages/Movie'

const BRoute = () => {
    return (
        <BrowserRouter>
            <Navigate />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/movie' element={<Movie />} />
            </Routes>
        </BrowserRouter>
    )
}

export default BRoute
