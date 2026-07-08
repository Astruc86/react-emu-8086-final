import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CarritoProvider } from './context/CartContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { BusquedaProvider } from './context/BusquedaContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <BusquedaProvider>
        <CarritoProvider>
          <App />
        </CarritoProvider>
      </BusquedaProvider>
    </AuthProvider>
  </BrowserRouter>
)
