import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/home";
import { About } from "./pages/about";
import { AppContext } from "./context/AppContext";

function App() {
  return (
    <>
    <AppContext>
      
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        
      </Routes>

    </AppContext>

    </>
  );
}

export default App;
