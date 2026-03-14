export function mostrarProdutos(){

document.getElementById("produtos").style.display="grid"
document.getElementById("favoritos").style.display="none"

}

export function mostrarFavoritos(){

document.getElementById("produtos").style.display="none"
document.getElementById("favoritos").style.display="grid"

}