import { pizzas } from '../data/pizzas'
import CardPizza from './CardPizza.jsx'

const Home = () => {
  return (
    <main className="container">
      <h2>Nuestras Pizzas</h2>
      <div className="grid">
        {pizzas.map(p => (
          <CardPizza key={p.id} {...p} />
        ))}
      </div>
    </main>
  )
}

export default Home
