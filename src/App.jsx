import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ClosetProvider } from './context/ClosetContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import MiCloset from './pages/MiCloset';
import AgregarPrenda from './pages/AgregarPrenda';
import CreadorOutfits from './pages/CreadorOutfits';
import Favoritos from './pages/Favoritos';

/**
 * Componente raíz de la aplicación Closet Virtual.
 * Configura el proveedor de estado global, la estructura visual y las rutas.
 */
function App() {
  return (
    <ClosetProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar />

          <main className="app-main">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/closet" element={<MiCloset />} />
              <Route path="/agregar" element={<AgregarPrenda />} />
              <Route path="/outfits" element={<CreadorOutfits />} />
              <Route path="/favoritos" element={<Favoritos />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </ClosetProvider>
  );
}

export default App;
