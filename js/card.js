import { pegarFavoritos, salvarFavoritos } from "./storage.js"

export function criarCard(produto){

const card = document.createElement("div")
card.className = "card"

const favoritos = pegarFavoritos()
const jaFavorito = favoritos.find(p => p.id === produto.id)

const botao = document.createElement("button")

botao.innerText = jaFavorito ? "💔 Desfavoritar" : "❤️ Favoritar"

botao.onclick = () => {

let fav = pegarFavoritos()

const existe = fav.find(p => p.id === produto.id)

if(existe){

fav = fav.filter(p => p.id !== produto.id)

}else{

fav.push(produto)

}

salvarFavoritos(fav)

document.dispatchEvent(new Event("favoritosAtualizados"))

}

card.innerHTML = `
<img src="${produto.image}">
<h3>${produto.title}</h3>
<p>R$ ${produto.price}</p>
`

card.appendChild(botao)

return card

}