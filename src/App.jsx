import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from "./router/PromoVideo"
import Services from './router/Services';
import News from './router/News';
import Contacts from './router/Contacts';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} /> 
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/news" element={<News />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </>
  );
}
export default App

