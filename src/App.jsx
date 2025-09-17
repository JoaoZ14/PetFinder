import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import PetRegistration from './pages/PetRegistration';
import Profile from './pages/Profile';
import Alerts from './pages/Alerts';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            <Route path="/" element={<Home />} />
            <Route path="/busca" element={<Search />} />
            <Route path="/cadastro" element={<PetRegistration />} />
            <Route path="/perfil" element={<Profile />} />
            <Route path="/alertas" element={<Alerts />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;
