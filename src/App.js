import './App.css';
import NavbarPropio from './components/NavbarPropio';
import 'bootstrap/dist/css/bootstrap.min.css';
import BannerPropio from './components/BannerPropio';
import Informacion from './components/Informacion';
import Cotizador from './components/Cotizador'

function App() {
  return (
    <div className="App">
      <NavbarPropio/>
      <BannerPropio/>
      <Informacion/>
      <Cotizador/>
    </div>
  );
}

export default App;
