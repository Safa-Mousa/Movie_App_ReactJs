import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router'; 
import Header from '../../components/Navbar';
import Home from '../../pages/Home';
import About from '../../pages/About';
import Movies from '../../pages/Movies';
import Details from '../../pages/Movies/details';
import Login from '../../pages/Login';
import Register from '../../pages/Register';
import Favorite from '../../pages/Favorite';
import NotFount from '../../pages/NotFound';

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path='/' element={<Movies />} />
                <Route path='/movies' element={<Movies />} />
                <Route path='/favorite' element={<Favorite />} />
                <Route path='/about' element={<About />} />
                <Route path='/movie/:id' element={<Details />} /> 
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='*' element={<NotFount />} />
            </Routes>
        </BrowserRouter>
    );
}