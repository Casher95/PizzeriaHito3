import { useState } from 'react'
import { pizzaCart } from '../data/pizzas'

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart)

  const increase = (id) => {
    setCart(cart.map(p => p.id === id ? {...p, qty: p.qty + 1} : p))
  }

  const decrease = (id) => {
    setCart(cart.map(p => p.id === id ? {...p, qty: p.qty - 1} : p).filter(p => p.qty > 0))
  }

  const total = cart.reduce((acc, p) => acc + p.price * p.qty, 0)

  return (
    <main className="container">
      <h2>🛒 Carrito de compras</h2>
      {cart.map(p => (
        <div key={p.id} className="card" style={{marginBottom:'1rem'}}>
          <div className="row">
            <img src={p.img} alt={`Pizza ${p.name}`} style={{width:"100px", borderRadius:"8px"}} />
            <div style={{flex:1, marginLeft:"1rem"}}>
              <h3>{p.name}</h3>
              <p>${p.price.toLocaleString('es-CL')} x {p.qty}</p>
              <div className="row">
                <button className="btn btn-ghost" onClick={() => decrease(p.id)}>−</button>
                <button className="btn btn-primary" onClick={() => increase(p.id)}>+</button>
              </div>
            </div>
          </div>
        </div>
      ))}
      <h3>Total: ${total.toLocaleString('es-CL')}</h3>
      <button className="btn btn-primary">Pagar ✅</button>
    </main>
  )
}

export default Cart
