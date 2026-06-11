import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MoodTracker from './pages/MoodTracker';
import Appointment from './pages/Appointment';
import About from './pages/About';
import './App.css';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/mood" element={<MoodTracker />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/about" element={<About />} />
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;