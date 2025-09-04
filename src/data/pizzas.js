// src/data/pizzas.js
import napolitana from "../img/napolitana.jfif"
import pepperoni from "../img/pepperoni.jpeg"
import cuatroQuesos from "../img/cuatro_quesos.jpg"
import vegetariana from "../img/vegetariana.jpg"
import hawaiana from "../img/hawaiana.jfif"
import mexicana from "../img/mexicana.jpeg"

export const pizzas = [
  {
    id: 1,
    name: "Napolitana",
    price: 8500,
    ingredients: ["Mozzarella", "Tomate", "Orégano", "Ajo"],
    img: napolitana
  },
  {
    id: 2,
    name: "Pepperoni",
    price: 9900,
    ingredients: ["Mozzarella", "Pepperoni"],
    img: pepperoni
  },
  {
    id: 3,
    name: "Cuatro Quesos",
    price: 10500,
    ingredients: ["Mozzarella", "Gouda", "Parmesano", "Gorgonzola"],
    img: cuatroQuesos
  },
  {
    id: 4,
    name: "Vegetariana",
    price: 9200,
    ingredients: ["Mozzarella", "Champiñón", "Pimiento", "Aceitunas"],
    img: vegetariana
  },
  {
    id: 5,
    name: "Hawaiana",
    price: 9800,
    ingredients: ["Mozzarella", "Piña", "Jamón"],
    img: hawaiana
  },
  {
    id: 6,
    name: "Mexicana",
    price: 10200,
    ingredients: ["Mozzarella", "Carne", "Ají", "Frijoles"],
    img: mexicana
  }
]

// Carrito inicial simulado
export const pizzaCart = [
  { id: 2, name: "Pepperoni", price: 9900, qty: 1, img: pepperoni },
  { id: 3, name: "Cuatro Quesos", price: 10500, qty: 2, img: cuatroQuesos }
]
