import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Perfil from "./Pages/Perfil";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/perfil/:id" element={<Perfil />} />
    </Routes>
  );
}

export default App;
