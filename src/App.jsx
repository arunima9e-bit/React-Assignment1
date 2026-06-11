import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./navbar";
import Home from "./home";
import About from "./about";
import MyForm from "./contact";


function App() {
  return (
    <BrowserRouter>   
      <Navbar /> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<MyForm />} />
        </Routes>    
    </BrowserRouter>
  );
}

export default App;