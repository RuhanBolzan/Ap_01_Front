export function pegarFavoritos(){

return JSON.parse(localStorage.getItem("favoritos")) || []

}

export function salvarFavoritos(lista){

localStorage.setItem("favoritos",JSON.stringify(lista))

}