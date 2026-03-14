import {mostrarProdutos,mostrarFavoritos} from "./router.js"

export function criarHeader(){

const header=document.getElementById("header")

header.innerHTML=`
<header>
<button id="btnProdutos">Produtos</button>
<button id="btnFavoritos">Favoritos</button>
<input id="busca" placeholder="buscar produto">
</header>
`

document.getElementById("btnProdutos").onclick=mostrarProdutos
document.getElementById("btnFavoritos").onclick=mostrarFavoritos

}