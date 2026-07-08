import { Routes, Route } from 'react-router-dom';
import Layout from './components/layouts/Layout';
import DetalleProducto from './components/items/DetalleProducto';
import ItemListContainer from './components/items/ItemListContainer';
import Contacto from './components/pages/Contacto';
import Carrito from './components/pages/Carrito';
import Inicio from './components/pages/Inicio';
import Login from './components/pages/Login';
import Registro from './components/pages/Registro';
import Dashboard from './components/pages/Dashboard';
import ResultadoBusqueda from './components/pages/ResultadoBusqueda';
import RutasProtegidas from './components/RutasProtegidas';
import './App.css';

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Inicio />} />
          <Route path='/contacto' element={<Contacto/>}/>
          <Route path='/productos' element={<ItemListContainer />} />
          <Route path="/producto/:id" element={<DetalleProducto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/busqueda" element={<ResultadoBusqueda />} />

          {/* Ruta protegida: solo admin */}
          <Route
            path="/dashboard"
            element={
              <RutasProtegidas rolesPermitidos={["admin"]}>
                <Dashboard />
              </RutasProtegidas>
            }
          />
          </Route>
        </Routes>
       
    </>   
  );
}

export default App;
