const Navbar = () => {
  return (
    <header className="nav">
      <div className="container" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div className="brand">
          <span className="brand-badge">MM</span>
          <span>Pizzería Mamma Mía</span>
        </div>
        <nav>
          <button className="btn btn-ghost">🛒 Carrito</button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
