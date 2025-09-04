const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <article className="card">
      <img src={img} alt={`Pizza ${name}`} />
      <h3>{name}</h3>
      <p><strong>${price.toLocaleString('es-CL')}</strong></p>
      <ul>
        {ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>
      <button className="btn btn-primary" style={{marginTop:'.5rem'}}>Agregar 🛒</button>
    </article>
  )
}

export default CardPizza
