import { pegarProdutos } from "./api.js"
import { criarCard } from "./card.js"
import { criarHeader } from "./header.js"
import { pegarFavoritos } from "./storage.js"

criarHeader()

const produtosDiv = document.getElementById("produtos")
const favDiv = document.getElementById("favoritos")

let listaProdutos = []

async function iniciar(){

const produtos = await pegarProdutos()

listaProdutos = produtos

document.getElementById("loading").style.display = "none"

mostrarProdutos(produtos)

}

function mostrarProdutos(lista){

produtosDiv.innerHTML = ""

lista.forEach(p => {

produtosDiv.appendChild(criarCard(p))

})

}

function carregarFavoritos(){

favDiv.innerHTML = ""

const favoritos = pegarFavoritos()

favoritos.forEach(p => {

favDiv.appendChild(criarCard(p))

})

}

document.addEventListener("click",(e)=>{

if(e.target.id === "btnFavoritos"){

document.getElementById("produtos").style.display = "none"
document.getElementById("favoritos").style.display = "grid"

carregarFavoritos()

}

if(e.target.id === "btnProdutos"){

document.getElementById("produtos").style.display = "grid"
document.getElementById("favoritos").style.display = "none"

}

})

document.addEventListener("input",(e)=>{

if(e.target.id === "busca"){

const texto = e.target.value.toLowerCase()

const filtrados = listaProdutos.filter(p =>
p.title.toLowerCase().includes(texto)
)

mostrarProdutos(filtrados)

}

})

document.addEventListener("favoritosAtualizados", () => {

if(document.getElementById("favoritos").style.display === "grid"){

carregarFavoritos()

}

})

iniciar()