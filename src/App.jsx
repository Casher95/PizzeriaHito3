import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Cart from './components/Cart.jsx'
// import LoginPage from "./components/LoginPage.jsx"
// import RegisterPage from "./components/RegisterPage.jsx"

const App = () => {
  return (
    <div className="app">
      <Navbar /> 

      {/* ===== OPCIONES SEGÚN EL HITO ===== */}
      {/* Hito 3 – Home */}
      <Home />

       {/*Hito 3 – Carrito (comenta Home arriba y recuerda descomentar esto) */}
       {/*<Cart />*/}

      {/* Futuro: Login / Register */}
      {/* <RegisterPage /> */}
      {/* <LoginPage /> */}

      <Footer />
    </div>
  )
}

export default App
