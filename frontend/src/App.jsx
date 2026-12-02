import Calculadora from './pages/Calculadora.jsx'
import Produtos from './pages/Produtos.jsx'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'

function Protegida({ children }) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protegida><Home /></Protegida>} />
      <Route path="/calculadora" element={<Protegida><Calculadora /></Protegida>} />
      <Route path="/produtos" element={<Protegida><Produtos /></Protegida>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}