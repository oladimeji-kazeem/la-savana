import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import MenuItemDetails from './pages/MenuItemDetails';
import Heritage from './pages/Heritage';
import Events from './pages/Events';
import Reservations from './pages/Reservations';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="menu/:id" element={<MenuItemDetails />} />
          <Route path="heritage" element={<Heritage />} />
          <Route path="events" element={<Events />} />
          <Route path="reservations" element={<Reservations />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
