export async function pegarProdutos(){

await fetch("https://fakestoreapi.com/products")

return [
{
id:2,
title:"Camisa do Internacional",
price:999,
image:"../imagens/inter.png"
},
{
id:1,
title:"Camisa do Grêmio",
price:0,
image:"../imagens/gremio.png"
},

{
id:3,
title:"Camisa do Flamengo",
price:350,
image:"../imagens/flamengo.png"
},

{
id:4,
title:"Camisa do Corinthians",
price:1,
image:"../imagens/corinthians.png"
},

{
id:5,
title:"Camisa do Palmeiras",
price:179,
image:"../imagens/palmeiras.png"
},

{
id:6,
title:"Camisa do São Paulo",
price:200,
image:"../imagens/saopaulo.png"
},

{
id:7,
title:"Camisa do Cruzeiro",
price:359,
image:"../imagens/cruzeiro.png"
},

{
id:8,
title:"Camisa do Vasco",
price:229,
image:"../imagens/vasco.png"
},

{
id:9,
title:"Camisa do Juventude",
price:139,
image:"../imagens/juventude.png"
},

{
id:10,
title:"Camisa do Santos ",
price:550,
image:"../imagens/santos.png"
}

]
}