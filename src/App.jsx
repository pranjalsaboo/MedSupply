import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Consumables from './pages/Consumables';
import Uniforms from './pages/Uniforms';
import RFID from './pages/RFID';
import Users from './pages/Users';
import Reports from './pages/Reports';

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/consumables" element={<Consumables />} />
            <Route path="/uniforms" element={<Uniforms />} />
            <Route path="/rfid" element={<RFID />} />
            <Route path="/users" element={<Users />} />
            <Route path="/reports" element={<Reports />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
