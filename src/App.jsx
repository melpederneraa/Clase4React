import { useState } from "react";
import { Navbar } from "./components/layout/navbar/Navbar";
import { Footer } from "./components/layout/footer/Footer";
import { Contador } from "./components/common/contador/Contador";
import { ItemListContainer } from "./components/pages/ItemListContainer/ItemListContainer";
import logoQuinino from "./assets/images/logo.png";
function App() {
  const [name, setName] = useState("");
  let nombre = "Mel";

  const saludar = () => {
    console.log('hola como estas');
  };
//ejecutando la funcion con <Navbar /> componente
  return (
    <div>
      <Navbar />
      <img src={logoQuinino} alt = "" />
      <ItemListContainer gretting = "Hola como estas?"/>
      <h2>Bienvenido a mi página de React</h2>
      <h4>Mi nombre es {nombre}</h4>
      <button onClick={saludar}>Saludar</button>
      
      <main>
        <h2>Aca van los productos</h2>
      </main>
      <Footer />
      <Contador name = {name}/>
    <button onClick={() => setName("Mel")}>Cambiar nombre</button>

    
    </div>
  );
}

export default App;
